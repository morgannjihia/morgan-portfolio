import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs font-mono text-muted-foreground">
          © {new Date().getFullYear()} Morgan Kahari. All rights reserved.
        </p>
        <p className="text-xs font-mono text-muted-foreground opacity-50">
          ICT Support &amp; Networking · Nairobi, Kenya
        </p>
      </div>
    </footer>
  );
}
