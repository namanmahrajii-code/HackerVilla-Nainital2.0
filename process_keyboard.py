from PIL import Image

img_path = r'C:\Users\Demo\HCKERVILLABYNAMAN\public\assets\keyboard_halftone.jpg'
img = Image.open(img_path).convert('RGB')
pixels = img.load()
width, height = img.size

img_red = Image.new('RGB', (width, height))
pix_red = img_red.load()

img_dark = Image.new('RGB', (width, height))
pix_dark = img_dark.load()

for y in range(height):
    for x in range(width):
        r, g, b = pixels[x, y]
        # Detect blue background: high blue relative to red and green
        if b > 90 and b > r * 1.25 and b > g * 1.1:
            # Luminosity for texture preservation
            lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
            
            # Deep crimson red version
            nr = min(255, max(40, int(185 * lum * 1.6)))
            ng = min(255, max(10, int(28 * lum * 1.2)))
            nb = min(255, max(10, int(28 * lum * 1.2)))
            pix_red[x, y] = (nr, ng, nb)
            
            # Pure dark / charcoal noir version
            ndr = int(r * 0.08)
            ndg = int(g * 0.08)
            ndb = int(b * 0.08)
            pix_dark[x, y] = (ndr, ndg, ndb)
        else:
            pix_red[x, y] = (r, g, b)
            pix_dark[x, y] = (r, g, b)

img_red.save(r'C:\Users\Demo\HCKERVILLABYNAMAN\public\assets\keyboard_crimson.jpg', quality=95)
img_dark.save(r'C:\Users\Demo\HCKERVILLABYNAMAN\public\assets\keyboard_dark.jpg', quality=95)
print("Successfully saved keyboard_crimson.jpg and keyboard_dark.jpg")
