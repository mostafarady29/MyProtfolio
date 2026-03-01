#!/bin/bash
# This script copies the user photo to the portfolio directory
# The user should run: bash save-photo.sh /path/to/your/photo.jpg
cp "$1" /home/mostafa/Work/protoflou/me.jpg
echo "Photo saved as me.jpg"
