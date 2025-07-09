// src/components/FacebookFeed.tsx
import { useEffect } from "react";

declare global {
  interface Window {
    FB: any;
  }
}

export function FacebookFeed() {
  useEffect(() => {
    if ((window as any).FB) return;
    const script = document.createElement("script");
    script.async = true;
    script.defer = true;
    script.crossOrigin = "anonymous";
    script.src = "https://connect.facebook.net/lv_LV/sdk.js#xfbml=1&version=v15.0";
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="w-full"
      style={{
        maxWidth: 320,
        height: 420,        // ← šeit
        overflowY: "auto",
        border: "1px solid #ddd",
        borderRadius: 4,
        padding: 8,
      }}
    >
      <div
        className="fb-page"
        data-href="https://www.facebook.com/ljk.lv"
        data-tabs="timeline"
        data-width="300"
        data-height="400"
        data-small-header="false"
        data-adapt-container-width="true"
        data-hide-cover="false"
        data-show-facepile="true"
      >
        <blockquote
          cite="https://www.facebook.com/ljk"
          className="fb-xfbml-parse-ignore"
        >
          <a href="https://www.facebook.com/ljk">LJK Facebook</a>
        </blockquote>
      </div>
    </div>
  );
}
