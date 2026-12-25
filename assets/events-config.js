/* ===========================================================================
   PAWS FOR A CAUSE: events (the one place to add or change an event)
   ---------------------------------------------------------------------------
   The Home, Events and Volunteer pages all read this list.
     - Only events with status "confirmed" are shown.
     - An event disappears by itself once its end time has passed.
     - With nothing upcoming, visitors are sent to the volunteer list instead.

   To add an event, copy a block, change the details, and keep the commas.
     start / end : date, time and Michigan offset.
                   Use -04:00 from mid-March to early November, -05:00 otherwise.
     details     : age limit, orientation or anything to bring. "" for none.
     register    : sign-up link. Use "" if no sign-up is needed.

   IMPORTANT: also add the event to the "Event" question in the Google Form,
   or volunteers will reach a form that does not list it.
   =========================================================================== */
window.PAWS_EVENTS = [
  {
    title: "Snaggletooth Cat Rescue volunteering",
    start: "2026-06-20T13:00:00-04:00",
    end: "2026-06-20T15:00:00-04:00",
    place: "227 Cloverland Dr, Lansing, MI 48910",
    details: "Ages 14 and up",
    register: "https://docs.google.com/forms/d/e/1FAIpQLScRlluMC_P15YlJ8YREvoAvlVcvBfnvWP2SpZ8t_iiQHBNwPA/viewform",
    status: "confirmed"
  }
];
