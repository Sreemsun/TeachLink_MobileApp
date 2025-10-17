from PIL import Image, ImageDraw, ImageFont
import os

def create_app_icon(size, output_path):
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (139, 21, 56, 255))  # Maroon background
    draw = ImageDraw.Draw(img)
    
    # Calculate proportions
    center_x, center_y = size // 2, size // 2
    
    # Draw white book shape
    book_width = int(size * 0.4)
    book_height = int(size * 0.35)
    book_left = center_x - book_width // 2
    book_top = int(size * 0.35)
    
    # Book pages (white rectangle)
    draw.rectangle(
        [book_left, book_top, book_left + book_width, book_top + book_height],
        fill=(255, 255, 255, 230)
    )
    
    # Book spine (middle line)
    draw.line(
        [center_x, book_top, center_x, book_top + book_height],
        fill=(139, 21, 56, 255),
        width=max(2, size // 100)
    )
    
    # Draw graduation cap on top (gold color)
    cap_size = int(size * 0.25)
    cap_y = int(size * 0.25)
    
    # Cap top (trapezoid approximation with polygon)
    cap_points = [
        (center_x, cap_y - cap_size // 3),
        (center_x - cap_size // 2, cap_y),
        (center_x + cap_size // 2, cap_y)
    ]
    draw.polygon(cap_points, fill=(252, 211, 77, 255))  # Gold
    
    # Draw link chain symbol at bottom
    link_size = int(size * 0.15)
    link_y = int(size * 0.75)
    link_thickness = max(3, size // 50)
    
    # Left link
    draw.arc(
        [center_x - link_size, link_y - link_size//4, center_x - link_size//4, link_y + link_size//4],
        start=90, end=270,
        fill=(255, 255, 255, 255),
        width=link_thickness
    )
    
    # Right link
    draw.arc(
        [center_x + link_size//4, link_y - link_size//4, center_x + link_size, link_y + link_size//4],
        start=270, end=90,
        fill=(255, 255, 255, 255),
        width=link_thickness
    )
    
    # Center connection
    draw.line(
        [center_x - link_size//4, link_y, center_x + link_size//4, link_y],
        fill=(255, 255, 255, 255),
        width=link_thickness
    )
    
    # Save the image
    img.save(output_path, 'PNG')
    print(f"Created icon: {output_path} ({size}x{size})")

# Android icon sizes
icon_sizes = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192
}

base_path = r'android\app\src\main\res'

for folder, size in icon_sizes.items():
    output_dir = os.path.join(base_path, folder)
    os.makedirs(output_dir, exist_ok=True)
    
    # Create both ic_launcher.png and ic_launcher_round.png
    create_app_icon(size, os.path.join(output_dir, 'ic_launcher.png'))
    create_app_icon(size, os.path.join(output_dir, 'ic_launcher_round.png'))

print("\nAll app icons created successfully!")
