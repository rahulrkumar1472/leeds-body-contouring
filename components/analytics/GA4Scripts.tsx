import Script from "next/script";

const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;

export function GA4Scripts() {
  if (!ga4Id) {
    return null;
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${ga4Id}', { anonymize_ip: true });
          `
        }}
      />
    </>
  );
}
