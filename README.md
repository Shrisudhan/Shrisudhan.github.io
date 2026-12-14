This is the source code to Shrisudhan Govindarajan's public academic website. Feel free to clone this code for your own personal use.
## CV

The CV content lives in `data/*.js` and is laid out by `cv.html`. The PDF (`data/CV.pdf`) is built from that page with headless Chrome. After editing any CV data, rebuild it:

```sh
./scripts/build-cv-pdf.sh
```
