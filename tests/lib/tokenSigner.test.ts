import { buildUserTokenGrant, Grants, signUserToken } from '@knocklabs/node';
import { generateKeyPairSync } from 'node:crypto';

const UUID_V4_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function decodeJwtPayload(token: string): unknown {
  const [, payload] = token.split('.');
  if (!payload) {
    throw new Error('Invalid token format');
  }

  const padded = payload
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(payload.length / 4) * 4, '=');
  return JSON.parse(Buffer.from(padded, 'base64').toString('utf8')) as unknown;
}

function decodeJwtPayloadRecord(token: string): Record<string, unknown> {
  const payload = decodeJwtPayload(token);
  if (!(typeof payload === 'object' && payload !== null)) {
    throw new Error('Invalid JWT payload');
  }

  return payload as Record<string, unknown>;
}

describe('buildUserTokenGrant', () => {
  it('is exported from root of package', () => {
    expect(buildUserTokenGrant).toBeDefined();
  });
});

describe('signUserToken', () => {
  let signingKey: string;

  beforeAll(() => {
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
    signingKey = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('is exported from root of package', () => {
    expect(signUserToken).toBeDefined();
  });

  it('should include every new grant', async () => {
    const token = await signUserToken('user-1', {
      signingKey,
      grants: [
        buildUserTokenGrant({ type: 'tenant', id: 'acme' }, [
          Grants.SlackChannelsWrite,
          Grants.MsTeamsChannelsWrite,
        ]),
        buildUserTokenGrant({ type: 'user', id: 'user-1' }, [
          Grants.MessageRead,
          Grants.MessageUpdate,
          Grants.MessageDelete,
          Grants.FeedRead,
          Grants.FeedUpdate,
          Grants.GuideRead,
          Grants.GuideUpdate,
          Grants.PreferenceCenterRead,
          Grants.ScheduleRead,
        ]),
      ],
    });

    expect(decodeJwtPayloadRecord(token)['grants']).toEqual({
      'https://api.knock.app/v1/objects/$tenants/acme': {
        'slack/channels_write': [],
        'ms_teams/channels_write': [],
      },
      'https://api.knock.app/v1/users/user-1': {
        'message/read': [],
        'message/update': [],
        'message/delete': [],
        'feed/read': [],
        'feed/update': [],
        'guide/read': [],
        'guide/update': [],
        'preference_center/read': [],
        'schedule/read': [],
      },
    });
  });

  it('should include the user, preference and object grants', async () => {
    const token = await signUserToken('user-1', {
      signingKey,
      grants: [
        buildUserTokenGrant({ type: 'user', id: 'user-1' }, [
          Grants.UserRead,
          Grants.UserWrite,
          Grants.UserFeedWrite,
          Grants.UserGuideRead,
          Grants.UserGuideWrite,
          Grants.PreferencesRead,
          Grants.PreferencesWrite,
        ]),
        buildUserTokenGrant({ type: 'object', collection: 'projects', id: 'p1' }, [
          Grants.PreferencesRead,
          Grants.PreferencesWrite,
          Grants.ObjectRead,
          Grants.ObjectWrite,
        ]),
      ],
    });

    expect(decodeJwtPayloadRecord(token)['grants']).toEqual({
      'https://api.knock.app/v1/users/user-1': {
        'user/read': [],
        'user/write': [],
        'user/feed_write': [],
        'user/guide_read': [],
        'user/guide_write': [],
        'preferences/read': [],
        'preferences/write': [],
      },
      'https://api.knock.app/v1/objects/projects/p1': {
        'preferences/read': [],
        'preferences/write': [],
        'object/read': [],
        'object/write': [],
      },
    });
  });

  describe('grantsVersion', () => {
    it.each([1, 2] as const)('should set the grants_version claim to %s', async (grantsVersion) => {
      const token = await signUserToken('user-1', { signingKey, grantsVersion });
      expect(decodeJwtPayloadRecord(token)['grants_version']).toBe(grantsVersion);
    });

    it('should not include grants_version by default', async () => {
      const token = await signUserToken('user-1', { signingKey });
      expect(decodeJwtPayloadRecord(token)).not.toHaveProperty('grants_version');
    });

    it.each([0, 3, '2', null])('should reject the unsupported version %p', async (grantsVersion) => {
      await expect(
        signUserToken('user-1', { signingKey, grantsVersion: grantsVersion as any }),
      ).rejects.toThrow('Unsupported grants version');
    });
  });

  describe('explicitGrants', () => {
    it('should set the explicit_grants claim when true', async () => {
      const token = await signUserToken('user-1', { signingKey, explicitGrants: true });
      expect(decodeJwtPayloadRecord(token)['explicit_grants']).toBe(true);
    });

    it.each([false, undefined])('should not include explicit_grants when %s', async (explicitGrants) => {
      const token = await signUserToken('user-1', { signingKey, explicitGrants });
      expect(decodeJwtPayloadRecord(token)).not.toHaveProperty('explicit_grants');
    });
  });

  describe('shouldGenerateJti', () => {
    it('should include a jti when shouldGenerateJti is true', async () => {
      const inputToken = await signUserToken('user-1', { signingKey, shouldGenerateJti: true });
      const actualPayload = decodeJwtPayloadRecord(inputToken);

      expect(actualPayload['jti']).toEqual(expect.any(String));
      expect(String(actualPayload['jti'])).toMatch(UUID_V4_REGEX);
    });

    it.each([false, undefined])(
      'should not include a jti when shouldGenerateJti is %s',
      async (shouldGenerateJti) => {
        const inputTokenFalse = await signUserToken('user-1', { signingKey, shouldGenerateJti });
        const actualPayloadFalse = decodeJwtPayloadRecord(inputTokenFalse);
        expect(actualPayloadFalse['jti']).toBeUndefined();
      },
    );

    it('should generate a different jti per token when shouldGenerateJti is true', async () => {
      // To make this check deterministic, we need to mock the system time,
      // with the parameter shouldGenerateJti as true, tokens should be
      // different even if the head and payload are the same.
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-01-01T00:00:00Z'));

      const inputToken1 = await signUserToken('user-1', { signingKey, shouldGenerateJti: true });
      const inputToken2 = await signUserToken('user-1', { signingKey, shouldGenerateJti: true });

      const actualPayload1 = decodeJwtPayloadRecord(inputToken1);
      const actualPayload2 = decodeJwtPayloadRecord(inputToken2);

      expect(actualPayload1['jti']).toEqual(expect.any(String));
      expect(actualPayload2['jti']).toEqual(expect.any(String));
      expect(actualPayload1['jti']).not.toEqual(actualPayload2['jti']);
    });

    it('should generate the same token when the head and payload are the same and shouldGenerateJti is false', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-01-01T00:00:00Z'));

      const inputToken1 = await signUserToken('user-1', { signingKey, shouldGenerateJti: false });
      const inputToken2 = await signUserToken('user-1', { signingKey, shouldGenerateJti: false });

      expect(inputToken1).toEqual(inputToken2);
    });
  });
});
