# Knock Node.js SDK Examples

This directory contains examples demonstrating how to use the Knock Node.js SDK.

## Token Signing

The Knock Node.js SDK provides functionality to sign authentication tokens for client-side requests. This is particularly useful for authenticating in-app feeds and other client-side components.

### Basic Usage

```typescript
import { signUserToken } from '@knocklabs/node';

// Generate a JWT token for user-1
const token = await signUserToken('user-1');

console.log('Token:', token);
```

### Advanced Usage with Grants

You can provide specific grants to control access to different resources:

```typescript
import { signUserToken, buildUserTokenGrant, Grants } from '@knocklabs/node';

const token = await signUserToken('user-1', {
  // Token valid for 12 hours (43200 seconds)
  expiresInSeconds: 43200,
  // Require the write grants to connect and disconnect Slack or Microsoft Teams
  grantsVersion: 2,
  // Grants for tenant and object access
  grants: [
    // Let the user connect Slack for a tenant and read its channels
    buildUserTokenGrant({ type: 'tenant', id: 'tenant-id' }, [Grants.SlackChannelsWrite]),
    // Grant access to specific objects
    buildUserTokenGrant({ type: 'object', id: 'object-id', collection: 'videos' }, [
      Grants.ChannelDataRead,
      Grants.ChannelDataWrite,
    ]),
  ],
});
```

By default, a token can access everything that belongs to its user. Set `explicitGrants` to limit the token to the grants you list:

```ts
const token = await signUserToken('user-1', {
  explicitGrants: true,
  grants: [
    buildUserTokenGrant({ type: 'user', id: 'user-1' }, [
      Grants.FeedRead,
      Grants.FeedUpdate,
      Grants.MessageRead,
    ]),
  ],
});
```

### Available Grants

The SDK provides several predefined grants:

- `Grants.SlackChannelsRead` - Access to read Slack channels
- `Grants.SlackChannelsWrite` - Access to connect and disconnect Slack, and to read Slack channels
- `Grants.MsTeamsChannelsRead` - Access to read Microsoft Teams channels
- `Grants.MsTeamsChannelsWrite` - Access to connect and disconnect Microsoft Teams, and to read Microsoft Teams channels
- `Grants.ChannelDataRead` - Access to read channel data
- `Grants.ChannelDataWrite` - Access to write channel data
- `Grants.UserRead` - Access to read the user's profile
- `Grants.UserWrite` - Access to update the user's profile
- `Grants.UserFeedRead` - Access to read user feed. `Grants.FeedRead` is the newer name
- `Grants.UserFeedWrite` - Access to update the status of items in the user's feed, such as marking them as read. `Grants.FeedUpdate` is the newer name
- `Grants.UserGuideRead` - Access to read the user's guides. `Grants.GuideRead` is the newer name
- `Grants.UserGuideWrite` - Access to update the status of the user's guides, such as marking them as seen. `Grants.GuideUpdate` is the newer name
- `Grants.PreferencesRead` - Access to read a user's or object's preferences
- `Grants.PreferencesWrite` - Access to write a user's or object's preferences
- `Grants.ObjectRead` - Access to read an object
- `Grants.ObjectWrite` - Access to update an object
- `Grants.FeedRead` - Access to read the user's feed
- `Grants.FeedUpdate` - Access to update the status of items in the user's feed, such as marking them as read
- `Grants.GuideRead` - Access to read the user's guides
- `Grants.GuideUpdate` - Access to update the status of the user's guides, such as marking them as seen
- `Grants.MessageRead` - Access to read the user's messages on every channel
- `Grants.MessageUpdate` - Access to update the status of the user's messages
- `Grants.MessageDelete` - Access to delete the user's messages
- `Grants.PreferenceCenterRead` - Access to read the preference center config for the user
- `Grants.ScheduleRead` - Access to read the user's schedules

### Running the Examples

To run the examples, first make sure you have the SDK installed and built:

```bash
# Install dependencies
yarn install

# Build the SDK
yarn build
```

Then you can run the examples:

```bash
# Run the token signing example
yarn ts-node examples/token-signing.ts
```

You may need to set up environment variables before running:

```bash
# Set your Knock API key
export KNOCK_API_KEY="your_api_key_here"

# Optionally, set a custom signing key for the advanced example
export CUSTOM_SIGNING_KEY="your_signing_key_here"
```

For more information about authentication and token signing, visit [Knock's Authentication Documentation](https://docs.knock.app/in-app-ui/security-and-authentication#authentication-with-enhanced-security-enabled).
