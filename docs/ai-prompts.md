# AI images और videos कैसे बनाएँ (Gemini Pro / Google Flow)

Website के अभी के scenes code से बने illustrations हैं। आपके Gemini Pro plan से असली visuals बनाकर इन्हें बदलना है। पूरा तरीका नीचे है।

## Steps

1. **Character sheet पहले बनाएँ (Gemini app → Nano Banana).** नीचे का "Character bible" paste करें और बाल कान्हा की सामने, बगल और 3/4 वाली एक sheet बनवाएँ। जो सबसे अच्छी लगे, उसे save कर लें। आगे हर image में यही reference attach करनी है।
2. **हर लीला की एक keyframe image बनाएँ (Nano Banana).** Character sheet attach करें और नीचे वाला लीला prompt डालें। Size 16:9 रखें।
3. **Keyframe से video बनाएँ (Google Flow → image-to-video).** वही keyframe **पहला और आख़िरी, दोनों frame** रखें, ताकि loop seamless बने। Loop prompt डालें, 8–10 सेकंड।
4. **मुझे भेजें।** MP4 files और keyframe images इस repo के `public/scenes/<theme>/` में डाल दें (या chat में भेज दें)। मैं इन्हें compress करके (WebM + MP4, 2 MB से कम) लगा दूँगा। Hotspots अपनी जगह रहेंगे।

**ध्यान रखें:**
- Website पर सिर्फ़ paid plan वाला output लगाएँ।
- जिस take में उँगलियाँ ग़लत हों, चेहरा बिगड़ा हो या मुकुट टूटा हो, उसे छोड़ दें।
- Launch से पहले किसी पुजारी या जानकार भक्त से scenes दिखवा लें।

## Character bible (हर image prompt के ऊपर)

```text
BAL KANHA: divine child ~5 years, gentle smile, large lotus-shaped eyes with soft kohl,
smooth dark blue-grey (shyam) skin with subtle glow, small golden mukut with one peacock
feather, sandalwood U-tilak, vaijayanti garland, saffron-yellow pitambar with gold border,
bamboo bansuri, gold armlets. Child-like rounded proportions, exactly five fingers per hand,
always serene or playful.
RADHA RANI: graceful young woman, warm complexion, serene devoted expression, rose-pink and
red lehenga-choli with gold zari, translucent dupatta over head, nath, maang-tikka, gajra.
Modest and dignified.
Style: premium stylised 3D animated feature-film look, soft rounded forms, handcrafted textures.

Avoid: extra fingers, fused fingers, extra limbs, distorted face, asymmetrical eyes, horror,
dark sinister mood, revealing clothing, modern objects, text, logo, watermark, broken crown,
cropped head, blurry, low resolution
```

## माखन चोरी

Keyframe:
```text
Inside a cosy mud-walled Braj kitchen at dawn, Bal Kanha stands on the shoulders of two
giggling cowherd friends, reaching a clay matki of white makhan hanging in a jute rope
chheenka, butter on his fingers, cheeky smile. Brass utensils, a wooden mathani nearby.
Warm volumetric sunbeams through a small arched window, floating dust motes,
saffron-turquoise-cream palette, eye-level medium-wide shot, 16:9, joyful and innocent mood.
Leave clear empty space on the left third for text.
```
Loop (Flow, first = last frame):
```text
Locked-off static camera. Kanha gently sways licking butter from his fingers, the matki
swings slightly on its rope, friends below wobble and giggle, peacock feather sways, dust
motes drift. Subtle continuous cyclic motion; scene returns to its starting pose. Constant
warm morning light.
```

## गौ चारण (जीवंत Pichwai)

```text
A Pichwai painting come to life, Nathdwara-style devotional textile composition: dark-blue
child Krishna in yellow pitambar and peacock-feather crown plays the flute under a kadamba
tree, symmetrically arranged white cows with painted horns, garlands and bells, lotus pond
in front, dense lotus border, flat perspective, rich mineral pigments, deep indigo night sky
with full moon, gold-leaf accents. Gentle animation only: cows slowly turn heads and flick
tails, lotus petals float, fireflies twinkle. Static camera, seamless loop. 16:9.
```

Gokul की चलती पट्टी (अलग 21:9 video):
```text
Gopis carrying matkis on their heads and cowherd boys leading cows walk slowly left to
right along a village path, side-on view, locked camera, gentle continuous pace,
golden-hour backlight, painterly stylised 3D, wide 21:9.
```

## बांसुरी और रास

```text
On a moonlit Yamuna ghat in Vrindavan on Sharad Purnima, youthful Krishna stands in a
graceful tribhanga pose playing the bansuri while Radha sits on a stone step listening with
eyes softly closed, a lotus in her hands. Silver moonlight, warm diya glow, floating lotus
lamps, fireflies, peacocks on the bank. Stylised 3D animation, soft volumetric moonbeams,
deep blue-silver palette with gold accents, devotional mood. 16:9. Loop: static camera,
diyas float and flicker, water ripples, flute tassel sways.
```

## उत्सव (सावन झूला)

```text
Bal Kanha seated on a flower-decorated wooden jhula in a Braj courtyard during Sawan,
marigold torans, mango leaves, light rain shimmer, gopis gently swinging the jhula,
gulal-coloured festive palette of saffron, magenta and gold. Stylised 3D animation, warm
light, joyful mood, 16:9. Loop: the jhula sways gently back and forth and returns to centre,
petals fall slowly.
```

## Shop-the-look (असली product पहनाकर)

```text
Use reference image 1 as the character (keep face, proportions, complexion identical).
Dress him in EXACTLY the outfit in reference image 2 (keep colour, embroidery, zari border
and lace placement unchanged), the crown in reference image 3 and the flute in reference 4.
Same scene, pose and lighting as the keyframe. Do not invent extra ornaments.
```
> Product page पर हमेशा असली product की photo ही लगेगी। AI से बनी image सिर्फ़ scene का माहौल दिखाने के लिए है।
