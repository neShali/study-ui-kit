export const iconNames = [
  "add_24",
  "alert_error_24",
  "alert_info_24",
  "alert_link_24",
  "alert_warning_24",
  "arrowLeft_24",
  "arrowRight_24",
  "bin_24",
  "bookmark_16",
  "burger_24",
  "calendar_20",
  "check_10",
  "check_24",
  "check_bold_24",
  "chevronDown_24",
  "chevronLeft_24",
  "chevronRight_24",
  "chevronUp_24",
  "chevronsDownRight_12",
  "clock_20",
  "close_16",
  "close_20",
  "close_24",
  "close_tag_20",
  "copy_24",
  "document_24",
  "download_20",
  "edit_24",
  "export_20",
  "friends_24",
  "heart_24",
  "heart_active_24",
  "hidePassword_24",
  "loaderCircle_24",
  "moon_24",
  "more_24",
  "notification_24",
  "profile_circle_24",
  "search_24",
  "search_normal_16",
  "settings_24",
  "showPassword_24",
  "slash_24",
  "sms_20",
  "sun_24",
  "tickCircle_24"
] as const;

export type IconName = (typeof iconNames)[number];

export const spriteId = "study-ui-9e7d4eb909e3";

export const glyphs: Record<IconName, { viewBox: string; body: string }> = {
  "add_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path fill=\"currentColor\" d=\"m20.333 11.25.076.004a.75.75 0 0 1 0 1.492l-.076.004H3.666a.75.75 0 0 1 0-1.5z\"></path><path fill=\"currentColor\" d=\"M11.25 20.334V3.667a.75.75 0 0 1 1.5 0v16.667a.75.75 0 0 1-1.5 0\"></path></g>"
  },
  "alert_error_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M14.417 3.667H9.583c-.566 0-1.366.333-1.766.733L4.4 7.817c-.4.4-.733 1.2-.733 1.766v4.834c0 .566.333 1.366.733 1.766L7.817 19.6c.4.4 1.2.733 1.766.733h4.834c.566 0 1.366-.333 1.766-.733l3.417-3.417c.4-.4.733-1.2.733-1.766V9.583c0-.566-.333-1.366-.733-1.766L16.183 4.4c-.4-.4-1.2-.733-1.766-.733m-5.334 11.25 5.834-5.834m0 5.834L9.083 9.083\"></path></g>"
  },
  "alert_info_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 20.333c4.583 0 8.333-3.75 8.333-8.333S16.583 3.667 12 3.667 3.667 7.417 3.667 12s3.75 8.333 8.333 8.333m0-11.666v4.166\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M11.995 15.333h.008\"></path></g>"
  },
  "alert_link_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M6.543 14.954a3.83 3.83 0 0 1-2.03-1.763c-1.07-1.95-.415-4.489 1.482-5.664L9.121 5.59a3.81 3.81 0 0 1 5.384 1.402c1.068 1.95.414 4.489-1.483 5.664l-.414.294\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M17.457 8.194a3.83 3.83 0 0 1 2.03 1.764c1.07 1.95.415 4.488-1.482 5.664l-3.126 1.937a3.81 3.81 0 0 1-5.384-1.403c-1.068-1.95-.414-4.488 1.483-5.664l.414-.294\"></path></g>"
  },
  "alert_warning_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 9.5v4.167m0 6.175H6.95c-2.892 0-4.1-2.067-2.7-4.592l2.6-4.683 2.45-4.4c1.483-2.675 3.917-2.675 5.4 0l2.45 4.408 2.6 4.683c1.4 2.525.183 4.592-2.7 4.592H12z\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M11.995 16.167h.008\"></path></g>"
  },
  "arrowLeft_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M12.058 7 7 12.058l5.058 5.059m5.775-5.059H7.142\"></path></g>"
  },
  "arrowRight_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"m12.775 7 5.058 5.058-5.058 5.059M7 12.058h10.692\"></path></g>"
  },
  "bin_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M19.5 6.983a85 85 0 0 0-8.35-.416q-2.475 0-4.95.25l-1.7.166m4.583-.841.184-1.092c.133-.792.233-1.383 1.641-1.383h2.184c1.408 0 1.516.625 1.641 1.391l.184 1.084m2.791 3.475-.541 8.391c-.092 1.309-.167 2.325-2.492 2.325h-5.35c-2.325 0-2.4-1.016-2.492-2.325l-.541-8.391m4.316 6.133h2.775m-3.466-3.333h4.166\"></path></g>"
  },
  "bookmark_16": {
    "viewBox": "0 0 16 16",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10.772 2h-5.55C3.996 2 3 3.044 3 4.315v8.452c0 1.08.743 1.535 1.652 1.013l2.81-1.625c.3-.174.783-.174 1.076 0l2.81 1.625c.91.528 1.652.072 1.652-1.013V4.315C12.994 3.044 11.998 2 10.772 2\"></path></g>"
  },
  "burger_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M4.5 7.833h15M4.5 12h15m-15 4.167h15\"></path></g>"
  },
  "calendar_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M7.333 3.334v2\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M12.667 3.334v2\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M4.333 8.06h11.333\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M16 7.667v5.667c0 2-1 3.333-3.333 3.333H7.333C5 16.667 4 15.333 4 13.333V7.668c0-2 1-3.333 3.333-3.333h5.334C15 4.334 16 5.667 16 7.667Z\"></path></g>"
  },
  "check_10": {
    "viewBox": "0 0 10 10",
    "body": "<g fill=\"none\"><path fill=\"currentColor\" d=\"M8.25 2.721a.375.375 0 1 1 .5.558L4.025 7.522 1.23 4.592a.375.375 0 0 1 .542-.518l2.294 2.404z\"></path></g>"
  },
  "check_24": {
    "viewBox": "0 0 25 25",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m4.24 13.442 5.5 5.5 11.02-11\"></path></g>"
  },
  "check_bold_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M16.725 8.85c.41.41.41 1.075 0 1.485l-5.032 5.033a1.05 1.05 0 0 1-1.485 0L7.8 12.96a1.05 1.05 0 1 1 1.485-1.485l1.665 1.666 4.29-4.29a1.05 1.05 0 0 1 1.485 0\" clip-rule=\"evenodd\"></path></g>"
  },
  "chevronDown_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m6 10 6 6 6-6\"></path></g>"
  },
  "chevronLeft_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m15 18-6-6 6-6\"></path></g>"
  },
  "chevronRight_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m9 18 6-6-6-6\"></path></g>"
  },
  "chevronUp_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m6 14 6-6 6 6\"></path></g>"
  },
  "chevronsDownRight_12": {
    "viewBox": "0 0 12 12",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.333 2v5.333H2m8-2.666V10H4.667\"></path></g>"
  },
  "clock_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M16.666 10A6.67 6.67 0 0 1 10 16.667 6.67 6.67 0 0 1 3.333 10 6.67 6.67 0 0 1 10 3.333 6.67 6.67 0 0 1 16.666 10\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m12.473 12.12-2.067-1.233c-.36-.214-.653-.727-.653-1.147V7.006\"></path></g>"
  },
  "close_16": {
    "viewBox": "0 0 16 16",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m3.2 12.8 9.6-9.6\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12.8 12.8 3.2 3.2\"></path></g>"
  },
  "close_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m5.2 14.8 9.6-9.6\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M14.8 14.8 5.2 5.2\"></path></g>"
  },
  "close_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M6 18 18 6\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M18 18 6 6\"></path></g>"
  },
  "close_tag_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m6.536 13.607 7.07-7.071m0 7.07-7.07-7.07\"></path></g>"
  },
  "copy_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M15.334 12.75v3.5c0 2.916-1.167 4.083-4.084 4.083h-3.5c-2.916 0-4.083-1.166-4.083-4.083v-3.5c0-2.917 1.167-4.084 4.083-4.084h3.5c2.917 0 4.084 1.167 4.084 4.084\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M20.334 7.75v3.5c0 2.916-1.167 4.083-4.084 4.083h-.916V12.75c0-2.917-1.167-4.084-4.084-4.084H8.667V7.75c0-2.917 1.167-4.083 4.083-4.083h3.5c2.917 0 4.084 1.166 4.084 4.083\"></path></g>"
  },
  "document_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M19.5 7.834v8.333c0 2.5-1.25 4.167-4.167 4.167H8.667c-2.917 0-4.167-1.667-4.167-4.167V7.834c0-2.5 1.25-4.167 4.167-4.167h6.666c2.917 0 4.167 1.667 4.167 4.167\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M14.084 5.75v1.667c0 .916.75 1.666 1.666 1.666h1.667m-8.75 3.75H12m-3.333 3.334h6.666\"></path></g>"
  },
  "download_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"m15.062 12.023-5.058 5.059-5.059-5.059\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M10 2.914V16.94\"></path></g>"
  },
  "edit_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"m13.108 6.182-7.186 7.137c-.271.271-.534.805-.587 1.175l-.323 2.661c-.114.961.621 1.618 1.636 1.454l2.819-.452c.393-.066.945-.337 1.216-.616l7.186-7.137c1.243-1.232 1.803-2.637-.131-4.353-1.926-1.7-3.388-1.101-4.63.131Z\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M12 7.5c.368 1.948 2.12 3.802 4.5 4\"></path></g>"
  },
  "export_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M10 3.334A6.67 6.67 0 0 0 3.333 10 6.67 6.67 0 0 0 10 16.667 6.67 6.67 0 0 0 16.666 10\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m10.667 9.333 5.467-5.466\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M16.666 6.554v-3.22h-3.22\"></path></g>"
  },
  "friends_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M9.634 11.058a1.5 1.5 0 0 0-.275 0 3.683 3.683 0 0 1-3.558-3.692c0-2.042 1.65-3.7 3.7-3.7a3.696 3.696 0 0 1 .133 7.392\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M15.675 5.334a2.915 2.915 0 0 1 2.916 2.917 2.92 2.92 0 0 1-2.808 2.916 1 1 0 0 0-.217 0\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M5.466 14.134c-2.017 1.35-2.017 3.55 0 4.892 2.291 1.533 6.05 1.533 8.341 0 2.017-1.35 2.017-3.55 0-4.892-2.283-1.525-6.041-1.525-8.341 0\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M17.281 18.666a4 4 0 0 0 1.634-.725c1.3-.975 1.3-2.583 0-3.558-.459-.35-1.017-.584-1.609-.717\"></path></g>"
  },
  "heart_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12.517 19.342c-.284.1-.75.1-1.034 0-2.416-.825-7.816-4.267-7.816-10.1 0-2.575 2.075-4.659 4.633-4.659 1.517 0 2.858.734 3.7 1.867a4.6 4.6 0 0 1 3.7-1.867c2.558 0 4.633 2.084 4.633 4.659 0 5.833-5.4 9.275-7.816 10.1\"></path></g>"
  },
  "heart_active_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path fill=\"currentColor\" d=\"M15.7 4.583A4.62 4.62 0 0 0 12 6.442a4.62 4.62 0 0 0-3.7-1.859c-2.558 0-4.633 2.084-4.633 4.659A8.9 8.9 0 0 0 4.1 12c1.317 4.167 5.375 6.658 7.383 7.342.284.1.75.1 1.034 0 2.008-.684 6.066-3.175 7.383-7.342a8.9 8.9 0 0 0 .433-2.758c0-2.575-2.075-4.659-4.633-4.659\"></path></g>"
  },
  "hidePassword_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m14.108 9.892-4.216 4.216a2.98 2.98 0 1 1 4.217-4.217\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M16.85 6.809c-1.458-1.1-3.125-1.7-4.85-1.7-2.942 0-5.683 1.733-7.592 4.733-.75 1.175-.75 3.15 0 4.325a12 12 0 0 0 2.259 2.642m2.35 1.466c.95.4 1.958.616 2.983.616 2.942 0 5.683-1.733 7.592-4.733.75-1.175.75-3.15 0-4.325a14 14 0 0 0-.884-1.225\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M14.925 12.584a2.97 2.97 0 0 1-2.35 2.35m-2.683-.825-6.225 6.225M20.333 3.667l-6.225 6.225\"></path></g>"
  },
  "loaderCircle_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M20.25 12A8.25 8.25 0 1 1 12 3.75\"></path></g>"
  },
  "moon_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M3.692 12.35c.3 4.292 3.941 7.783 8.3 7.975 3.075.133 5.825-1.3 7.475-3.558.683-.925.316-1.542-.825-1.334a8 8 0 0 1-1.734.117c-4.075-.167-7.408-3.575-7.425-7.6a7.4 7.4 0 0 1 .625-3.042c.45-1.033-.091-1.525-1.133-1.083-3.3 1.392-5.558 4.717-5.283 8.525\"></path></g>"
  },
  "more_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path fill=\"currentColor\" d=\"M7 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0m7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0m7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0\"></path></g>"
  },
  "notification_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M12.017 4.425c-2.759 0-5 2.242-5 5v2.408c0 .509-.217 1.284-.475 1.717l-.959 1.592c-.591.983-.183 2.075.9 2.441 3.592 1.2 7.467 1.2 11.059 0a1.67 1.67 0 0 0 .9-2.441l-.959-1.592c-.25-.433-.466-1.208-.466-1.717V9.425c0-2.75-2.25-5-5-5Z\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M13.558 4.667a5.63 5.63 0 0 0-3.083 0 1.65 1.65 0 0 1 1.542-1.05c.7 0 1.3.433 1.541 1.05\"></path><path stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M14.517 17.883c0 1.375-1.125 2.5-2.5 2.5a2.5 2.5 0 0 1-1.767-.733 2.5 2.5 0 0 1-.733-1.767\"></path></g>"
  },
  "profile_circle_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12.1 12.65a.8.8 0 0 0-.2 0 2.724 2.724 0 0 1-2.633-2.725A2.73 2.73 0 0 1 12 7.19a2.73 2.73 0 0 1 .1 5.458\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M17.616 18.15A8.28 8.28 0 0 1 12 20.333a8.28 8.28 0 0 1-5.617-2.183c.083-.784.583-1.55 1.475-2.15 2.283-1.517 6.017-1.517 8.283 0 .892.6 1.392 1.366 1.475 2.15\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 20.333a8.333 8.333 0 1 0 0-16.666 8.333 8.333 0 0 0 0 16.666\"></path></g>"
  },
  "search_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M11.583 19.5a7.917 7.917 0 1 0 0-15.833 7.917 7.917 0 0 0 0 15.833m8.75.833-1.666-1.666\"></path></g>"
  },
  "search_normal_16": {
    "viewBox": "0 0 16 16",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.75 12.5a4.75 4.75 0 1 0 0-9.5 4.75 4.75 0 0 0 0 9.5\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m13 13-1-1\"></path></g>"
  },
  "settings_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M3.667 12.733v-1.466c0-.867.708-1.584 1.583-1.584 1.508 0 2.125-1.066 1.367-2.375A1.583 1.583 0 0 1 7.2 5.15l1.442-.825c.658-.392 1.508-.158 1.9.5l.091.158c.75 1.309 1.984 1.309 2.742 0l.092-.158c.391-.658 1.241-.892 1.9-.5l1.441.825a1.583 1.583 0 0 1 .584 2.158c-.759 1.309-.142 2.375 1.366 2.375.867 0 1.584.709 1.584 1.584v1.466c0 .867-.709 1.584-1.584 1.584-1.508 0-2.125 1.066-1.366 2.375a1.58 1.58 0 0 1-.584 2.158l-1.441.825c-.659.392-1.509.158-1.9-.5l-.092-.158c-.75-1.309-1.983-1.309-2.742 0l-.091.158c-.392.658-1.242.892-1.9.5L7.2 18.85a1.58 1.58 0 0 1-.583-2.158c.758-1.309.141-2.375-1.367-2.375a1.59 1.59 0 0 1-1.583-1.584\"></path></g>"
  },
  "showPassword_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M14.983 12A2.98 2.98 0 0 1 12 14.983 2.98 2.98 0 0 1 9.017 12 2.98 2.98 0 0 1 12 9.017 2.98 2.98 0 0 1 14.983 12\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 18.891c2.942 0 5.683-1.733 7.592-4.733.75-1.175.75-3.15 0-4.325-1.909-3-4.65-4.733-7.592-4.733S6.317 6.833 4.408 9.833c-.75 1.175-.75 3.15 0 4.325 1.909 3 4.65 4.733 7.592 4.733\"></path></g>"
  },
  "slash_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 20.333c4.6 0 8.333-3.733 8.333-8.333 0-4.6-3.733-8.333-8.333-8.333C7.4 3.667 3.667 7.4 3.667 12c0 4.6 3.733 8.333 8.333 8.333Z\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M17.75 6.167 6.083 17.833\"></path></g>"
  },
  "sms_20": {
    "viewBox": "0 0 20 20",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"M13.333 15.667H6.666c-2 0-3.333-1-3.333-3.333V7.667c0-2.333 1.333-3.333 3.333-3.333h6.667c2 0 3.333 1 3.333 3.333v4.667c0 2.333-1.333 3.333-3.333 3.333Z\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"1.5\" d=\"m13.334 8-2.087 1.667c-.687.546-1.813.546-2.5 0L6.667 8\"></path></g>"
  },
  "sun_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 17.417a5.417 5.417 0 1 0 0-10.834 5.417 5.417 0 0 0 0 10.834\"></path><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m17.95 17.95-.108-.108m0-11.684.108-.108zM6.05 17.95l.108-.108zM12 3.733v-.066zm0 16.6v-.066zM3.733 12h-.066zm16.6 0h-.066zM6.158 6.158 6.05 6.05z\"></path></g>"
  },
  "tickCircle_24": {
    "viewBox": "0 0 24 24",
    "body": "<g fill=\"none\"><path fill=\"currentColor\" d=\"M12.001 2.917c4.997 0 9.084 4.086 9.084 9.083s-4.087 9.084-9.084 9.084S2.918 16.997 2.918 12s4.086-9.083 9.083-9.083m0 1.5c-4.169 0-7.583 3.414-7.583 7.583s3.414 7.584 7.583 7.584 7.584-3.415 7.584-7.584-3.415-7.583-7.584-7.583m3.012 4.693a.75.75 0 0 1 1.06 1.063l-4.725 4.716a.75.75 0 0 1-1.06 0l-2.36-2.359a.75.75 0 0 1 1.061-1.06l1.828 1.828z\"></path></g>"
  }
};
