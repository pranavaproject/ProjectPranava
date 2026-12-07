import React from 'react';

interface JsonLdClientProps {
  data: object;
}

export default function JsonLdClient({ data }: JsonLdClientProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
