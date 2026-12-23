/**
 * User token signing functionality for Knock authentication
 */

export enum Grants {
  SlackChannelsRead = 'slack/channels_read',
  SlackChannelsWrite = 'slack/channels_write',
  MsTeamsChannelsRead = 'ms_teams/channels_read',
  MsTeamsChannelsWrite = 'ms_teams/channels_write',
  ChannelDataRead = 'channel_data/read',
  ChannelDataWrite = 'channel_data/write',
  UserFeedRead = 'user/feed_read',
  MessagesRead = 'messages/read',
  MessagesUpdate = 'messages/update',
  PreferenceCenterRead = 'preference_center/read',
  SchedulesRead = 'schedules/read',
}

/**
 * The versions of the grant rules that a user token can opt in to
 */
export type GrantsVersion = 1 | 2;

export type TokenGrantOptions = Grants[];

export type TokenEntity = TenantTokenEntity | UserTokenEntity | ObjectTokenEntity;

export interface TenantTokenEntity {
  type: 'tenant';
  id: string;
  collection?: never;
}

export interface ObjectTokenEntity {
  type: 'object';
  id: string;
  collection: string;
}

export interface UserTokenEntity {
  type: 'user';
  id: string;
  collection?: never;
}

export type TokenGrant = {
  entity: string;
  grants: Partial<Record<Grants, []>>;
};
