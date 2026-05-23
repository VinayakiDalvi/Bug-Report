#!/usr/bin/env python3
"""
BugPilot Frontend Setup Script
Creates all necessary folders and files for the frontend application
"""

import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_DIR = os.path.join(BASE_DIR, 'src')

# Define the folder structure to create
FOLDERS = [
    'src/services',
    'src/utils',
    'src/context',
    'src/components/common',
    'src/components/bugs',
    'src/components/bugReports',
    'src/pages',
]

def create_folders():
    """Create all required folders"""
    for folder in FOLDERS:
        path = os.path.join(BASE_DIR, folder)
        os.makedirs(path, exist_ok=True)
        print(f"✓ Created {folder}")

def main():
    print("🚀 BugPilot Frontend Setup")
    print("=" * 50)
    print(f"Base directory: {BASE_DIR}")
    print()
    
    try:
        create_folders()
        print()
        print("✅ All folders created successfully!")
        print()
        print("Next steps:")
        print("1. Copy all the source files from SETUP_INSTRUCTIONS.md")
        print("2. Create each file in its corresponding path")
        print("3. Run: npm run dev")
        print()
        
    except Exception as e:
        print(f"❌ Error: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
