/**
 * Token signing functionality for Knock authentication
 */

import { type JWTHeaderParameters, type JWTPayload, SignJWT, importPKCS8 } from 'jose';
import { uuid4 } from '../internal/utils/uuid';
import type { GrantsVersion, TokenEntity, TokenGrant, TokenGrantOptions } from './userTokens';

// Default hostname for Knock API
const DEFAULT_HOSTNAME = 'https://api.knock.app';

const SUPPORTED_GRANTS_VERSIONS: readonly GrantsVersion[] = [1, 2];

/**
 * Options for signing a user token
 */
export interface SignUserTokenOptions {
  /**
   * The signing key to use (in PEM or base-64 encoded format)
   * If not provided, it will try to use process.env.KNOCK_SIGNING_KEY
   */
  signingKey?: string | undefined;

  /**
   * How long the token should be valid for in seconds
   * @default 3600 (1 hour)
   */
  expiresInSeconds?: number | undefined;

  /**
   * Grants to include in the token
   */
  grants?: TokenGrant[] | undefined;

  /**
   * The version of the grant rules that Knock applies to the token. On version 2, connecting and
   * disconnecting Slack or Microsoft Teams requires `Grants.SlackChannelsWrite` or
   * `Grants.MsTeamsChannelsWrite`. When not provided, Knock uses its default version.
   */
  grantsVersion?: GrantsVersion | undefined;

  /**
   * If true, limits the token to the access listed in `grants`. Otherwise, the token can access
   * everything that belongs to the user, whether or not it's listed in `grants`.
   * @default false
   */
  explicitGrants?: boolean | undefined;

  /**
   * If true, generates a JWT ID (jti) and includes it in the token
   * @default false
   */
  shouldGenerateJti?: boolean | undefined;
}

/**
 * Prepare the signing key for use
 */
function prepareSigningKey(key?: string): string {
  const maybeSigningKey = key ?? process.env['KNOCK_SIGNING_KEY'];
  if (!maybeSigningKey)
    throw new Error(
      'No signing key provided. Set KNOCK_SIGNING_KEY environment variable or pass signingKey option.',
    );

  // If it's already in PEM format
  if (maybeSigningKey.startsWith('-----BEGIN')) return maybeSigningKey;

  // LS0tLS1CRUdJTi is the base64 encoded version of "-----BEGIN"
  if (maybeSigningKey.startsWith('LS0tLS1CRUdJTi'))
    return Buffer.from(maybeSigningKey, 'base64').toString('utf-8');

  throw new Error('Invalid signing key format. Must be PEM or base64 encoded PEM.');
}

/**
 * Prepare the token entity URI
 */
function prepareTokenEntityUri(entity: TokenEntity): string {
  switch (entity.type) {
    case 'user':
      return `${DEFAULT_HOSTNAME}/v1/users/${entity.id}`;
    case 'tenant':
      return `${DEFAULT_HOSTNAME}/v1/objects/$tenants/${entity.id}`;
    case 'object':
      return `${DEFAULT_HOSTNAME}/v1/objects/${entity.collection}/${entity.id}`;
  }
}

/**
 * Create and sign a JWT using jose
 */
async function createJWT(
  header: JWTHeaderParameters,
  payload: JWTPayload,
  privateKey: string,
): Promise<string> {
  const key = await importPKCS8(privateKey, 'RS256');

  const jwt = new SignJWT(payload);
  jwt.setProtectedHeader(header);

  return jwt.sign(key);
}

/**
 * Prepare user token grants
 */
export function maybePrepareUserTokenGrants(
  grants: TokenGrant[] | undefined,
): Record<string, TokenGrant['grants']> | undefined {
  if (!grants) return undefined;

  // Given a list of token grants, flattens them into a single object
  // like: { "entity": { "slack/channels_read": [] } }
  return grants.reduce<Record<string, TokenGrant['grants']>>((acc, grant) => {
    if (acc[grant.entity]) {
      const currentGrants = acc[grant.entity];
      return { ...acc, [grant.entity]: { ...currentGrants, ...grant.grants } };
    } else {
      return { ...acc, [grant.entity]: grant.grants };
    }
  }, {});
}

/**
 * Helper function to build user token grants to pass to the `signUserToken` method.
 *
 * @param entity {TokenEntity} The type of entity to build a grant for
 * @param grants {TokenGrantOptions} A list of grants to give to the entity for the user
 *
 * @returns {TokenGrant} A single token grant that can be passed to the signUserToken function
 */
export function buildUserTokenGrant(entity: TokenEntity, grants: TokenGrantOptions): TokenGrant {
  return {
    entity: prepareTokenEntityUri(entity),
    grants: grants.reduce((acc, grant) => ({ ...acc, [grant]: [] }), {}),
  };
}

/**
 * Generate JWT for authenticating client-side requests (e.g. in-app feeds)
 * For more information, visit https://docs.knock.app/in-app-ui/security-and-authentication#authentication-with-enhanced-security-enabled
 *
 * @param userId {string} The ID of the user that needs a token, e.g. the user viewing an in-app feed.
 * @param options Optionally specify the signing key to use (in PEM or base-64 encoded format), and how long the token should be valid for in seconds
 * @returns {Promise<string>} A JWT token that can be used to authenticate requests to the Knock API (e.g. by passing into the <KnockFeedProvider /> component)
 */
export async function signUserToken(userId: string, options?: SignUserTokenOptions): Promise<string> {
  const signingKey = prepareSigningKey(options?.signingKey);
  const grantsVersion = options?.grantsVersion;
  if (grantsVersion !== undefined && !SUPPORTED_GRANTS_VERSIONS.includes(grantsVersion)) {
    throw new Error(
      `Unsupported grants version: ${grantsVersion}. Must be one of ${SUPPORTED_GRANTS_VERSIONS.join(', ')}.`,
    );
  }

  // JWT NumericDates specified in seconds
  const currentTime = Math.floor(Date.now() / 1000);
  // Default to 1 hour from now
  const expireInSeconds = options?.expiresInSeconds ?? 60 * 60;

  const header: JWTHeaderParameters = {
    alg: 'RS256',
    typ: 'JWT',
  };

  const payload: JWTPayload = {
    sub: userId,
    grants: maybePrepareUserTokenGrants(options?.grants),
    ...(grantsVersion !== undefined && { grants_version: grantsVersion }),
    ...(options?.explicitGrants && { explicit_grants: true }),
    iat: currentTime,
    exp: currentTime + expireInSeconds,
    ...(options?.shouldGenerateJti && { jti: uuid4() }),
  };

  return createJWT(header, payload, signingKey);
}
