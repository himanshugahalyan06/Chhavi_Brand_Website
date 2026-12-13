/** Duration of the scroll-driven bag campaign sequence, in seconds. */
export const DURATION = 20;

/** The opening composition returns at the end of the camera rewind. */
export const OPENING_FRAME = `${import.meta.env.BASE_URL}media/campaign-opening.jpg`;

/** Camera landings: opening frame, then one stop for each bag. */
export const FRAME_TIMES = [0, 10, 15, 20] as const;
