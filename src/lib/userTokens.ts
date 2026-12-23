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
  UserRead = 'user/read',
  UserWrite = 'user/write',
  UserFeedRead = 'user/feed_read',
  UserFeedWrite = 'user/feed_write',
  UserGuideRead = 'user/guide_read',
  UserGuideWrite = 'user/guide_write',
  PreferencesRead = 'preferences/read',
  PreferencesWrite = 'preferences/write',
  ObjectRead = 'object/read',
  ObjectWrite = 'object/write',
  FeedRead = 'feed/read',
  FeedUpdate = 'feed/update',
  GuideRead = 'guide/read',
  GuideUpdate = 'guide/update',
  MessageRead = 'message/read',
  MessageUpdate = 'message/update',
  MessageDelete = 'message/delete',
  PreferenceCenterRead = 'preference_center/read',
  ScheduleRead = 'schedule/read',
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
