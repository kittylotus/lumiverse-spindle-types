import { CoreEventType } from 'lumiverse-spindle-types';
import type { SpindleAPI, SpindleFrontendContext, UserLoggedOutPayloadDTO } from 'lumiverse-spindle-types';

declare const spindle: SpindleAPI;
declare const ctx: SpindleFrontendContext;

const backendUnsub: () => void = spindle.on(CoreEventType.USER_LOGGED_OUT, (payload, userId) => {
  const event: UserLoggedOutPayloadDTO = payload;
  const scope: string | undefined = userId;
  const session: string | undefined = payload.sessionId;
  void [event, scope, session];
});
const frontendUnsub: () => void = ctx.events.on('USER_LOGGED_OUT', (payload) => {
  const userId: string = payload.userId;
  const reason: 'logout' | 'session_lost' | 'account_changed' = payload.reason;
  // @ts-expect-error Session credentials are never exposed by the event.
  payload.token;
  void [userId, reason];
});
void [backendUnsub, frontendUnsub];
