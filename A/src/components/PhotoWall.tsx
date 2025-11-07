import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Upload, User } from 'lucide-react';
import { mockPhotos } from '../config';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PhotoWall() {
  const [photos] = useState(mockPhotos);

  const handleUpload = () => {
    // Mock upload functionality
    alert('Photo upload feature - In production, this would open a file picker');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2>Photo Wall</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Share your favorite moments from the event
            </p>
          </div>
          <Button onClick={handleUpload} className="gap-2">
            <Upload className="w-4 h-4" />
            Upload Photo
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative group overflow-hidden rounded-lg bg-muted"
            >
              <ImageWithFallback
                src={photo.url}
                alt={photo.caption}
                className="w-full h-64 object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="text-white text-sm mb-1">{photo.caption}</p>
                <div className="flex items-center gap-1 text-white/80 text-xs">
                  <User className="w-3 h-3" />
                  <span>{photo.uploader}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
