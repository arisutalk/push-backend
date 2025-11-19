/** biome-ignore-all lint/suspicious/noConstEnum: Intended, it is not used in runtime and only for type checking. */

import type { fcm_v1 } from "@googleapis/fcm";

export type Color = fcm_v1.Schema$Color;
export type MessageCondition =
    | { token: string }
    | { topic: string }
    | { condition: string };
/**
 * Input only.
 */
export type Message = {
    /**
     * Input only. Android specific options for messages sent through [FCM connection server](https://goo.gl/4GLdUl).
     */
    android?: AndroidConfig;
    /**
     * Input only. [Apple Push Notification Service](https://goo.gl/MXRTPa) specific options.
     */
    apns?: ApnsConfig;
    /**
     * Input only. Arbitrary key/value payload, which must be UTF-8 encoded. The key should not be a reserved word ("from", "message_type", or any word starting with "google." or "gcm.notification."). When sending payloads containing only data fields to iOS devices, only normal priority (`"apns-priority": "5"`) is allowed in [`ApnsConfig`](/docs/reference/fcm/rest/v1/projects.messages#apnsconfig).
     */
    data?: {
        [key: string]: string;
    } | null;
    /**
     * Input only. Template for FCM SDK feature options to use across all platforms.
     */
    fcm_options?: FcmOptions;
    /**
     * Input only. Basic notification template to use across all platforms.
     */
    notification?: Notification;
    /**
     * Input only. [Webpush protocol](https://tools.ietf.org/html/rfc8030) options.
     */
    webpush?: WebpushConfig;
} & MessageCondition;
export type MessageOutput = {
    /**
     * Output Only. The identifier of the message sent, in the format of `projects/projectId/messages/{message_id}`.
     */
    name?: string | null;
};

/**
 * Basic notification template to use across all platforms.
 */
export type Notification = fcm_v1.Schema$Notification;
/**
 * Request to send a message to specified target.
 */
export type SendMessageRequest = {
    /**
     * Required. Message to send.
     */
    message?: Message;
    /**
     * Flag for testing the request without actually delivering the message.
     */
    validate_only?: boolean | null;
};
/**
 * [Webpush protocol](https://tools.ietf.org/html/rfc8030) options.
 */
export type WebpushConfig = {
    /**
     * Arbitrary key/value payload. If present, it will override google.firebase.fcm.v1.Message.data.
     */
    data?: {
        [key: string]: string;
    } | null;
    /**
     * Options for features provided by the FCM SDK for Web.
     */
    fcm_options?: WebpushFcmOptions;
    /**
     * HTTP headers defined in webpush protocol. Refer to [Webpush protocol](https://tools.ietf.org/html/rfc8030#section-5) for supported headers, e.g. "TTL": "15".
     */
    headers?: {
        [key: string]: string;
    } | null;
    /**
     * Web Notification options as a JSON object. Supports Notification instance properties as defined in [Web Notification API](https://developer.mozilla.org/en-US/docs/Web/API/Notification). If present, "title" and "body" fields override [google.firebase.fcm.v1.Notification.title] and [google.firebase.fcm.v1.Notification.body].
     */
    notification?: {
        // biome-ignore lint/suspicious/noExplicitAny: It is defined as any JSON object in the official doc.
        [key: string]: any;
    } | null;
};
/**
 * Options for features provided by the FCM SDK for Web.
 */
export type WebpushFcmOptions = {
    /**
     * Label associated with the message's analytics data.
     */
    analytics_label?: string | null;
    /**
     * The link to open when the user clicks on the notification. For all URL values, HTTPS is required.
     */
    link?: string | null;
};

/**
 * Platform independent options for features provided by the FCM SDKs.
 */
export type FcmOptions = {
    /**
     * Label associated with the message's analytics data.
     */
    analytics_label?: string | null;
};

export type AndroidConfig = {
    /**
     * An identifier of a group of messages that can be collapsed, so that only the last message gets sent when delivery can be resumed. A maximum of 4 different collapse keys is allowed at any given time.
     */
    collapse_key?: string | null;
    /**
     * Arbitrary key/value payload. If present, it will override google.firebase.fcm.v1.Message.data.
     */
    data?: {
        [key: string]: string;
    } | null;
    /**
     * Optional. If set to true, messages will be allowed to be delivered to the app while the device is in direct boot mode. See [Support Direct Boot mode](https://developer.android.com/training/articles/direct-boot).
     */
    direct_boot_ok?: boolean | null;
    /**
     * Options for features provided by the FCM SDK for Android.
     */
    fcm_options?: AndroidFcmOptions;
    /**
     * Notification to send to android devices.
     */
    notification?: AndroidNotification;
    /**
     * Message priority. Can take "normal" and "high" values. For more information, see [Setting the priority of a message](https://goo.gl/GjONJv).
     */
    priority?: "NORMAL" | "HIGH" | null;
    /**
     * Package name of the application where the registration token must match in order to receive the message.
     */
    restricted_package_name?: string | null;
    /**
     * How long (in seconds) the message should be kept in FCM storage if the device is offline. The maximum time to live supported is 4 weeks, and the default value is 4 weeks if not set. Set it to 0 if want to send the message immediately. In JSON format, the Duration type is encoded as a string rather than an object, where the string ends in the suffix "s" (indicating seconds) and is preceded by the number of seconds, with nanoseconds expressed as fractional seconds. For example, 3 seconds with 0 nanoseconds should be encoded in JSON format as "3s", while 3 seconds and 1 nanosecond should be expressed in JSON format as "3.000000001s". The ttl will be rounded down to the nearest second.
     */
    ttl?: string | null;
};
/**
 * Options for features provided by the FCM SDK for Android.
 */
export type AndroidFcmOptions = {
    /**
     * Label associated with the message's analytics data.
     */
    analytics_label?: string | null;
};
export const enum AndroidNotificationPriority {
    /**
     * If priority is unspecified, notification priority is set to PRIORITY_DEFAULT.
     */
    PRIORITY_UNSPECIFIED = "PRIORITY_UNSPECIFIED",
    /**
     * Lowest notification priority. Notifications with this PRIORITY_MIN might not be shown to the user except under special circumstances, such as detailed notification logs.
     */
    PRIORITY_MIN = "PRIORITY_MIN",
    /**
     * Lower notification priority. The UI may choose to show the notifications smaller, or at a different position in the list, compared with notifications with PRIORITY_DEFAULT.
     */
    PRIORITY_LOW = "PRIORITY_LOW",
    /**
     * Default notification priority. If the application does not prioritize its own notifications, use this value for all notifications.
     */
    PRIORITY_DEFAULT = "PRIORITY_DEFAULT",
    /**
     * Higher notification priority. Use this for more important notifications or alerts. The UI may choose to show these notifications larger, or at a different position in the notification lists, compared with notifications with PRIORITY_DEFAULT.
     */
    PRIORITY_HIGH = "PRIORITY_HIGH",
    /**
     * Highest notification priority. Use this for the application's most important items that require the user's prompt attention or input.
     */
    PRIORITY_MAX = "PRIORITY_MAX",
}
/**
 * Notification to send to android devices.
 */
export type AndroidNotification = {
    /**
     * The notification's body text. If present, it will override google.firebase.fcm.v1.Notification.body.
     */
    body?: string | null;
    /**
     * Variable string values to be used in place of the format specifiers in body_loc_key to use to localize the body text to the user's current localization. See [Formatting and Styling](https://goo.gl/MalYE3) for more information.
     */
    body_loc_args?: string[] | null;
    /**
     * The key to the body string in the app's string resources to use to localize the body text to the user's current localization. See [String Resources](https://goo.gl/NdFZGI) for more information.
     */
    body_loc_key?: string | null;
    /**
     * If set, display notifications delivered to the device will be handled by the app instead of the proxy.
     */
    bypass_proxy_notification?: boolean | null;
    /**
     * The [notification's channel id](https://developer.android.com/guide/topics/ui/notifiers/notifications#ManageChannels) (new in Android O). The app must create a channel with this channel ID before any notification with this channel ID is received. If you don't send this channel ID in the request, or if the channel ID provided has not yet been created by the app, FCM uses the channel ID specified in the app manifest.
     */
    channel_id?: string | null;
    /**
     * The action associated with a user click on the notification. If specified, an activity with a matching intent filter is launched when a user clicks on the notification.
     */
    click_action?: string | null;
    /**
     * The notification's icon color, expressed in #rrggbb format.
     */
    color?: string | null;
    /**
     * If set to true, use the Android framework's default LED light settings for the notification. Default values are specified in [config.xml](https://android.googlesource.com/platform/frameworks/base/+/master/core/res/res/values/config.xml). If `default_light_settings` is set to true and `light_settings` is also set, the user-specified `light_settings` is used instead of the default value.
     */
    default_lightSettings?: boolean | null;
    /**
     * If set to true, use the Android framework's default sound for the notification. Default values are specified in [config.xml](https://android.googlesource.com/platform/frameworks/base/+/master/core/res/res/values/config.xml).
     */
    default_sound?: boolean | null;
    /**
     * If set to true, use the Android framework's default vibrate pattern for the notification. Default values are specified in [config.xml](https://android.googlesource.com/platform/frameworks/base/+/master/core/res/res/values/config.xml). If `default_vibrate_timings` is set to true and `vibrate_timings` is also set, the default value is used instead of the user-specified `vibrate_timings`.
     */
    default_vibrate_timings?: boolean | null;
    /**
     * Set the time that the event in the notification occurred. Notifications in the panel are sorted by this time. A point in time is represented using [protobuf.Timestamp](https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/Timestamp).
     */
    event_time?: string | null;
    /**
     * The notification's icon. Sets the notification icon to myicon for drawable resource myicon. If you don't send this key in the request, FCM displays the launcher icon specified in your app manifest.
     */
    icon?: string | null;
    /**
     * Contains the URL of an image that is going to be displayed in a notification. If present, it will override google.firebase.fcm.v1.Notification.image.
     */
    image?: string | null;
    /**
     * Settings to control the notification's LED blinking rate and color if LED is available on the device. The total blinking time is controlled by the OS.
     */
    light_settings?: LightSettings;
    /**
     * Set whether or not this notification is relevant only to the current device. Some notifications can be bridged to other devices for remote display, such as a Wear OS watch. This hint can be set to recommend this notification not be bridged. See [Wear OS guides](https://developer.android.com/training/wearables/notifications/bridger#existing-method-of-preventing-bridging)
     */
    local_only?: boolean | null;
    /**
     * Sets the number of items this notification represents. May be displayed as a badge count for launchers that support badging.See [Notification Badge](https://developer.android.com/training/notify-user/badges). For example, this might be useful if you're using just one notification to represent multiple new messages but you want the count here to represent the number of total new messages. If zero or unspecified, systems that support badging use the default, which is to increment a number displayed on the long-press menu each time a new notification arrives.
     */
    notification_count?: number | null;
    /**
     * Set the relative priority for this notification. Priority is an indication of how much of the user's attention should be consumed by this notification. Low-priority notifications may be hidden from the user in certain situations, while the user might be interrupted for a higher-priority notification. The effect of setting the same priorities may differ slightly on different platforms. Note this priority differs from `AndroidMessagePriority`. This priority is processed by the client after the message has been delivered, whereas [AndroidMessagePriority](https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages#androidmessagepriority) is an FCM concept that controls when the message is delivered.
     */
    notification_priority?: AndroidNotificationPriority | null;
    /**
     * Setting to control when a notification may be proxied.
     */
    proxy?: string | null;
    /**
     * The sound to play when the device receives the notification. Supports "default" or the filename of a sound resource bundled in the app. Sound files must reside in /res/raw/.
     */
    sound?: string | null;
    /**
     * When set to false or unset, the notification is automatically dismissed when the user clicks it in the panel. When set to true, the notification persists even when the user clicks it.
     */
    sticky?: boolean | null;
    /**
     * Identifier used to replace existing notifications in the notification drawer. If not specified, each request creates a new notification. If specified and a notification with the same tag is already being shown, the new notification replaces the existing one in the notification drawer.
     */
    tag?: string | null;
    /**
     * Sets the "ticker" text, which is sent to accessibility services. Prior to API level 21 (`Lollipop`), sets the text that is displayed in the status bar when the notification first arrives.
     */
    ticker?: string | null;
    /**
     * The notification's title. If present, it will override google.firebase.fcm.v1.Notification.title.
     */
    title?: string | null;
    /**
     * Variable string values to be used in place of the format specifiers in title_loc_key to use to localize the title text to the user's current localization. See [Formatting and Styling](https://goo.gl/MalYE3) for more information.
     */
    title_loc_args?: string[] | null;
    /**
     * The key to the title string in the app's string resources to use to localize the title text to the user's current localization. See [String Resources](https://goo.gl/NdFZGI) for more information.
     */
    title_loc_key?: string | null;
    /**
     * Set the vibration pattern to use. Pass in an array of [protobuf.Duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Duration) to turn on or off the vibrator. The first value indicates the `Duration` to wait before turning the vibrator on. The next value indicates the `Duration` to keep the vibrator on. Subsequent values alternate between `Duration` to turn the vibrator off and to turn the vibrator on. If `vibrate_timings` is set and `default_vibrate_timings` is set to `true`, the default value is used instead of the user-specified `vibrate_timings`.
     */
    vibrate_timings?: string[] | null;
    /**
     * Set the [Notification.visibility](https://developer.android.com/reference/android/app/Notification.html#visibility) of the notification.
     */
    visibility?: string | null;
};

export const enum AndroidVisibility {
    /*
    If unspecified, default to Visibility.PRIVATE.
    */
    VISIBILITY_UNSPECIFIED = "VISIBILITY_UNSPECIFIED",
    /**
     * Show this notification on all lockscreens, but conceal sensitive or private information on secure lockscreens.
     */
    PRIVATE = "PRIVATE",
    /**
     * Show this notification in its entirety on all lockscreens.
     */
    PUBLIC = "PUBLIC",
    /**
     * Do not reveal any part of this notification on a secure lockscreen.
     */
    SECRET = "SECRET",
}
/**
 * [Apple Push Notification Service](https://goo.gl/MXRTPa) specific options.
 */
export type ApnsConfig = {
    /**
     * Options for features provided by the FCM SDK for iOS.
     */
    fcm_options?: ApnsFcmOptions;
    /**
     * HTTP request headers defined in Apple Push Notification Service. Refer to [APNs request headers](https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/sending_notification_requests_to_apns) for supported headers such as `apns-expiration` and `apns-priority`. The backend sets a default value for `apns-expiration` of 30 days and a default value for `apns-priority` of 10 if not explicitly set.
     */
    headers?: {
        [key: string]: string;
    } | null;
    /**
     * Optional. [Apple Live Activity](https://developer.apple.com/design/human-interface-guidelines/live-activities) token to send updates to. This token can either be a push token or [push-to-start](https://developer.apple.com/documentation/activitykit/activity/pushtostarttoken) token from Apple. To start, update, or end a live activity remotely using FCM, construct an [`aps payload`](https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications#Construct-the-payload-that-starts-a-Live-Activity) and put it in the [`apns.payload`](https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages#ApnsConfig) field.
     */
    live_activity_token?: string | null;
    /**
     * APNs payload as a JSON object, including both `aps` dictionary and custom payload. See [Payload Key Reference](https://developer.apple.com/documentation/usernotifications/setting_up_a_remote_notification_server/generating_a_remote_notification). If present, it overrides google.firebase.fcm.v1.Notification.title and google.firebase.fcm.v1.Notification.body.
     */
    payload?: {
        // biome-ignore lint/suspicious/noExplicitAny: It is defined as any JSON object in the official doc. https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages
        [key: string]: any;
    } | null;
};
/**
 * Options for features provided by the FCM SDK for iOS.
 */
export type ApnsFcmOptions = {
    /**
     * Label associated with the message's analytics data.
     */
    analytics_label?: string | null;
    /**
     * Contains the URL of an image that is going to be displayed in a notification. If present, it will override google.firebase.fcm.v1.Notification.image.
     */
    image?: string | null;
};
export type LightSettings = {
    /**
     * Required. Set `color` of the LED with [google.type.Color](https://github.com/googleapis/googleapis/blob/master/google/type/color.proto).
     */
    color?: Color;
    /**
     * Required. Along with `light_on_duration `, define the blink rate of LED flashes. Resolution defined by [proto.Duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Duration)
     */
    light_off_duration?: string | null;
    /**
     * Required. Along with `light_off_duration`, define the blink rate of LED flashes. Resolution defined by [proto.Duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Duration)
     */
    light_on_duration?: string | null;
};
