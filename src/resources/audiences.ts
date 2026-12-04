// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as UsersAPI from './users/users';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * An Audience is a segment of users.
 */
export class Audiences extends APIResource {
  /**
   * Adds one or more members to the specified audience.
   *
   * @example
   * ```ts
   * await client.audiences.addMembers('key', {
   *   members: [
   *     {
   *       tenant: 'ingen_isla_nublar',
   *       user: {
   *         email: 'ellie@ingen.net',
   *         id: 'dr_sattler',
   *         name: 'Dr. Ellie Sattler',
   *       },
   *     },
   *   ],
   * });
   * ```
   */
  addMembers(key: string, params: AudienceAddMembersParams, options?: RequestOptions): APIPromise<void> {
    const { create_audience, ...body } = params;
    return this._client.post(path`/v1/audiences/${key}/members`, {
      query: { create_audience },
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns a paginated list of members for the specified audience.
   *
   * Static audiences list members by the time they were added, newest first.
   *
   * Dynamic audiences list their current members ordered by user ID. They support
   * only forward pagination with `after` and return a `null` `total_count`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const audienceMember of client.audiences.listMembers(
   *   'key',
   * )) {
   *   // ...
   * }
   * ```
   */
  listMembers(
    key: string,
    query: AudienceListMembersParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AudienceMembersEntriesCursor, AudienceMember> {
    return this._client.getAPIList(path`/v1/audiences/${key}/members`, EntriesCursor<AudienceMember>, {
      query,
      ...options,
    });
  }

  /**
   * Removes one or more members from the specified audience.
   *
   * @example
   * ```ts
   * await client.audiences.removeMembers('key', {
   *   members: [{ user: { id: 'dr_sattler' } }],
   * });
   * ```
   */
  removeMembers(key: string, body: AudienceRemoveMembersParams, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/audiences/${key}/members`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type AudienceMembersEntriesCursor = EntriesCursor<AudienceMember>;

/**
 * An audience member.
 */
export interface AudienceMember {
  /**
   * The typename of the schema.
   */
  __typename: string;

  /**
   * Timestamp when the resource was created.
   */
  added_at: string;

  /**
   * A [User](/concepts/users) represents an individual in your system who can
   * receive notifications through Knock. Users are the most common recipients of
   * notifications and are always referenced by your internal identifier.
   */
  user: UsersAPI.User;

  /**
   * The unique identifier of the user.
   */
  user_id: string;

  /**
   * The unique identifier for the tenant.
   */
  tenant?: string | null;
}

/**
 * An audience member.
 */
export interface AudienceMemberRequest {
  /**
   * A set of parameters to inline-identify a user with. Inline identifying the user
   * will ensure that the user is available before the request is executed in Knock.
   * It will perform an upsert for the user you're supplying, replacing any
   * properties specified.
   */
  user: UsersAPI.InlineIdentifyUserRequest;

  /**
   * The unique identifier for the tenant.
   */
  tenant?: string | null;
}

export interface AudienceAddMembersParams {
  /**
   * Body param: A list of audience members to add. You can add up to 1,000 members
   * per request.
   */
  members: Array<AudienceMemberRequest>;

  /**
   * Query param: Create the audience if it does not exist.
   */
  create_audience?: boolean;
}

export interface AudienceListMembersParams extends EntriesCursorParams {}

export interface AudienceRemoveMembersParams {
  /**
   * A list of audience members to remove. You can remove up to 1,000 members per
   * request.
   */
  members: Array<AudienceMemberRequest>;
}

export declare namespace Audiences {
  export {
    type AudienceMember as AudienceMember,
    type AudienceMemberRequest as AudienceMemberRequest,
    type AudienceMembersEntriesCursor as AudienceMembersEntriesCursor,
    type AudienceAddMembersParams as AudienceAddMembersParams,
    type AudienceListMembersParams as AudienceListMembersParams,
    type AudienceRemoveMembersParams as AudienceRemoveMembersParams,
  };
}
