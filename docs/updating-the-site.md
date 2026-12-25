# Updating the PAWS website

Changes merged into `main` go live at pawsforacausemi.org within a few minutes.

## Photos

Every photo spot has a fixed size, so a new photo never shifts the page.

| Spot | File | Size (pixels) | Now |
|---|---|---|---|
| Home, top of page | `images/photos/home-hero.jpg` | 1440 x 1650 | Two volunteers with a cat, Ingham County Animal Control & Shelter |
| Home, story | `images/photos/home-story.jpg` | 1200 x 800 | Dog at the Fur Ball Gala |
| Home, photo row 1 | `images/photos/field-1.jpg` | 900 x 900 | Filled |
| Home, photo row 2 | `images/photos/field-2.jpg` | 875 x 875 | Filled |
| Home, photo row 3 | `images/photos/field-3.jpg` | 900 x 900 | **Empty:** volunteers at a shelter day |
| Home, photo row 4 | `images/photos/field-4.jpg` | 900 x 900 | **Empty:** a supply drive or fundraiser |
| Donate | `images/photos/donate.jpg` | 1148 x 875 | Filled |
| Link preview (texts, social posts) | `images/photos/share.jpg` | 1200 x 630 | Crop of the home photo. Change them together |

**To swap a photo:** save the new one with the same file name and size, and replace the file. Then update its `alt` text (and caption, if it has one) in the page so the words match the picture.

**To fill an empty spot:** add the photo, open `index.html`, find "PHOTO SLOTS", replace the `photo__space` div with an `<img>` like the ones above it, and delete `is-empty`.

**To see empty spots:** they are hidden from visitors. Add `?photos=show` to the address, for example `pawsforacausemi.org/?photos=show`.

Before publishing, check that everyone recognizable has agreed to be shown, and that a parent or guardian has agreed for anyone under 18. Keep files under about 400 KB.

## Gallery

`gallery.html` has one album per event, newest first. The photos are copies of PAWS Instagram posts, so new posts don't appear by themselves.

**To add an album:**
1. Save five photos in `images/gallery/`, named like the others (`event-name-1.jpg` to `event-name-5.jpg`). Photo 1 is the large one.
2. For upright photos, make photo 1 1080 x 1440 and the rest 660 x 880. For sideways photos, use 1200 x 900 and 800 x 600, and add `album__photos--wide` to the list's class.
3. Copy a whole `<section class="album">` block to the top of the list. Change the heading, its `id` (and the matching `aria-labelledby`), the text, the Instagram link and date, the photo names and each `alt`.
4. Add `album__photos--right` to every other album to put the large photo on the right.

**To remove a photo:** swap in another with the same file name, and update its `alt`.

## Events

1. Add the event to `assets/events-config.js`. Instructions are at the top of that file.
2. Add the same event to the "Event" question in the Event Volunteer Sign Up Google Form.

Home, Events and Volunteer all update from that one file. Events disappear when they end. With none coming up, visitors are sent to the volunteer list.

## Volunteer list form

The form requires a Google sign-in, so it is linked, not embedded. To let anyone fill it in, open the form in Google Forms, then Settings > Responses, and turn off "Limit to 1 response" and any setting that restricts who can respond. Test it in a private window. Then remove the sign-in note and the "No Google account?" line from the `volunteer-list` section of `volunteer.html`.

## Donations

Amounts and Stripe links live in `assets/donate-config.js`.

- `donate.html` opens one-time giving with $50 selected.
- `donate.html?freq=monthly` opens monthly giving. Add `&amount=25`, `50` or `100` to pick the amount.
- `donate.html?amount=100` opens one-time giving at that amount. `?amount=custom` opens the custom field.
- Custom monthly gifts stay off until a recurring "customer chooses" Stripe link is added as `links.monthly.custom`.
- Each amount must match what its Stripe link charges. If you change one, change both.

## Facebook

The old footer link opened "This content isn't available right now" for people who aren't signed in, so it was removed. Once there is a public Page, add it next to Instagram in the footer of each page.
