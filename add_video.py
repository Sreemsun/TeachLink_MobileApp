"""
TeachLink Video Uploader
This script helps you add videos to your TeachLink app database
"""

import os
import sys

def get_file_size(file_path):
    """Get file size in human-readable format"""
    size_bytes = os.path.getsize(file_path)
    
    if size_bytes < 1024:
        return f"{size_bytes} B"
    elif size_bytes < 1024 * 1024:
        return f"{size_bytes / 1024:.1f} KB"
    else:
        return f"{size_bytes / (1024 * 1024):.1f} MB"

def get_file_type(file_path):
    """Determine file type based on extension"""
    ext = os.path.splitext(file_path)[1].lower()
    
    video_exts = ['.mp4', '.avi', '.mov', '.mkv', '.wmv', '.flv', '.webm']
    pdf_exts = ['.pdf']
    image_exts = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']
    
    if ext in video_exts:
        return 'VIDEO'
    elif ext in pdf_exts:
        return 'PDF'
    elif ext in image_exts:
        return 'IMAGE'
    else:
        return 'FILE'

def main():
    print("=" * 60)
    print("        TeachLink Video Uploader")
    print("=" * 60)
    print()
    
    # Get the base path
    base_path = r"C:\Sreemsun\appp\TeachLink\android\app\src\main\assets"
    
    # Check if path exists
    if not os.path.exists(base_path):
        print("❌ Error: Assets folder not found!")
        print(f"   Expected: {base_path}")
        return
    
    print("📁 Available folders:")
    print("   1. videos/")
    print("   2. documents/")
    print("   3. images/")
    print()
    
    # Get file path
    print("Enter the full path to your file:")
    file_path = input("> ").strip('"')  # Remove quotes if copy-pasted
    
    if not os.path.exists(file_path):
        print(f"❌ Error: File not found: {file_path}")
        return
    
    # Get file info
    file_name = os.path.basename(file_path)
    file_type = get_file_type(file_path)
    file_size = get_file_size(file_path)
    
    # Determine destination folder
    if file_type == 'VIDEO':
        dest_folder = os.path.join(base_path, 'videos')
    elif file_type == 'PDF':
        dest_folder = os.path.join(base_path, 'documents')
    elif file_type == 'IMAGE':
        dest_folder = os.path.join(base_path, 'images')
    else:
        dest_folder = os.path.join(base_path, 'documents')
    
    dest_path = os.path.join(dest_folder, file_name)
    
    print()
    print("📋 File Information:")
    print(f"   Name: {file_name}")
    print(f"   Type: {file_type}")
    print(f"   Size: {file_size}")
    print(f"   Destination: {dest_path}")
    print()
    
    # Get title
    default_title = os.path.splitext(file_name)[0].replace('_', ' ').title()
    print(f"Enter a title for this resource (or press Enter for '{default_title}'):")
    title = input("> ").strip()
    if not title:
        title = default_title
    
    # Copy file
    print()
    print("📦 Copying file...")
    try:
        import shutil
        shutil.copy2(file_path, dest_path)
        print("✅ File copied successfully!")
    except Exception as e:
        print(f"❌ Error copying file: {e}")
        return
    
    # Generate database entry
    relative_path = f"{os.path.basename(dest_folder)}/{file_name}"
    db_entry = f"['{title}', '{file_type}', '{relative_path}', '{file_size}', teacherId],"
    
    print()
    print("=" * 60)
    print("✅ SUCCESS! File added to assets folder")
    print("=" * 60)
    print()
    print("📝 Now add this line to your database.js file:")
    print()
    print("   Location: C:\\Sreemsun\\appp\\TeachLink\\src\\database\\database.js")
    print("   Section: 'Insert sample video resources' (around line 170)")
    print()
    print("   Add this line:")
    print(f"   {db_entry}")
    print()
    print("=" * 60)
    print()
    print("🔨 Next steps:")
    print("   1. Open database.js and add the line above")
    print("   2. Rebuild the app with these commands:")
    print()
    print("   cd C:\\Sreemsun\\appp\\TeachLink")
    print("   npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res")
    print("   cd android")
    print("   $env:JAVA_HOME=\"C:\\Program Files\\Microsoft\\jdk-17.0.16.8-hotspot\"")
    print("   .\\gradlew.bat assembleDebug")
    print("   C:\\Users\\SREEMSUN\\AppData\\Local\\Android\\Sdk\\platform-tools\\adb.exe install -r .\\app\\build\\outputs\\apk\\debug\\app-debug.apk")
    print()

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n❌ Cancelled by user")
    except Exception as e:
        print(f"\n\n❌ Error: {e}")
    
    input("\nPress Enter to exit...")
