// src/components/FacebookFeed.tsx
import { useEffect } from "react";

declare global {
  interface Window { fbAsyncInit: () => void; FB: any; }
}

export function FacebookFeed() {
  useEffect(() => {
    // 1) Ensure fb-root exists
    if (!document.getElementById("fb-root")) {
      const fbRoot = document.createElement("div");
      fbRoot.id = "fb-root";
      document.body.insertBefore(fbRoot, document.body.firstChild);
    }

    // 2) Load SDK once, with your App ID in the hash
    if (!document.getElementById("facebook-jssdk")) {
      window.fbAsyncInit = () => {
        window.FB.init({
          appId   : "1372586540709364",  // ← your App ID
          xfbml   : true,
          version : "v17.0",
        });
      };
      const script = document.createElement("script");
      script.id = "facebook-jssdk";
      script.src = `
        https://connect.facebook.net/lv_LV/sdk.js
        #xfbml=1
        &version=v17.0
        &appId=1372586540709364
      `.trim().replace(/\s+/g, "");
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      document.body.appendChild(script);
    } else {
      window.FB && window.FB.XFBML.parse();
    }
  }, []);

  return (
    <div
      style={{
        maxWidth: 340,
        height: 430,
        border: "1px solid #ddd",
        borderRadius: 4,
        overflowY: "auto",
      }}
    >
      <div
        className="fb-page"
        data-href="https://www.facebook.com/ljk.lv"
        data-tabs="timeline"
        data-width="320"
        data-height="420"
        data-small-header="false"
        data-adapt-container-width="true"
        data-hide-cover="false"
        data-show-facepile="true"
      />
    </div>
  );
}
export default FacebookFeed;
