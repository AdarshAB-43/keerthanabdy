# Assets Folder

This folder contains all the static assets for Divya's birthday website.

## Required Files:

1. **teddy.gif** - Animated teddy bear for the landing page
2. **memory1.jpg** - First memory image
3. **memory2.jpg** - Second memory image  
4. **memory3.jpg** - Third memory image (optional)
5. **song.mp3** - Birthday song for the surprise page

## Instructions:

Please add your own files to this folder:
- Replace the example Pexels images with your actual memories
- Add a cute teddy bear GIF for the landing page animation
- Add a birthday song MP3 file for the surprise page
- Ensure all files are properly named as referenced in the components

## Current Setup:

The website currently uses placeholder images from Pexels for demonstration. Replace these with your actual memories by:

1. Adding your images to this folder
2. Updating the import statements in the components
3. Replacing the Pexels URLs with local imports

Example for memories:
```typescript
import memory1 from '../assets/memory1.jpg';
import memory2 from '../assets/memory2.jpg';
import teddyGif from '../assets/teddy.gif';
```