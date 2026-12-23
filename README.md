# Abdul Ghafoor Chappal Maker (React + Vite)

## Deploy without installing anything
Drag the `dist` folder onto https://app.netlify.com/drop

## Run on your computer
Install Node.js (LTS) from https://nodejs.org, then in this folder:

    npm install
    npm run dev        # open the address it prints
    npm run build      # creates a new "dist" folder for hosting

## Deploy on Vercel or Netlify from GitHub
Build command: `npm run build`   Output folder: `dist`

## What to edit
- `src/data.js`: prices, colours, designs, phone number, links
- `public/images/`: product photos, named `<design>-<colour>.webp`
- `src/styles.css`: website colours (the `:root` block and the "white / black / leather" block)
- `src/components/`: one file per section

After any change run `npm run build` again and upload the new `dist`.

## Note
Orders are sent as WhatsApp messages. There is no online payment or order database.
The extra product colours are digital previews made from the shop's photos.
