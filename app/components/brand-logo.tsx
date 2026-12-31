import Image from "next/image";
import type { CredentialBrand } from "../content/portfolio";

export function BrandLogo({ brand }: { brand: CredentialBrand }) {
  if (brand === "astronomer")
    return (
      <span className="brand-logo brand-astronomer">
        <Image
          src="/brands/astronomer.svg"
          loading="eager"
          alt="Astronomer"
          width={232}
          height={24}
        />
      </span>
    );
  if (brand === "microsoft")
    return (
      <span className="brand-logo">
        <span className="microsoft-mark" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>Microsoft</span>
      </span>
    );
  if (brand === "aws")
    return (
      <span className="brand-logo brand-aws">
        <svg
          width="45"
          height="30"
          viewBox="0 0 60 38"
          aria-label="AWS"
          role="img"
        >
          <text
            x="2"
            y="25"
            fill="currentColor"
            fontSize="29"
            fontFamily="Arial,sans-serif"
            letterSpacing="-1.8"
          >
            aws
          </text>
          <path
            d="M5 30c14 8 31 7 44-1m-7-1 8 1-2 7"
            fill="none"
            stroke="#e6a34c"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="aws-udacity">× Udacity</span>
      </span>
    );
  if (brand === "google")
    return (
      <span className="brand-logo">
        <svg
          width="21"
          height="21"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Google"
        >
          <path
            fill="#4285F4"
            d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.7h11a9.4 9.4 0 0 1-4.1 6.2v5.2h6.6c3.9-3.6 6.1-8.8 6.1-15.1Z"
          />
          <path
            fill="#34A853"
            d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.2c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20.4 20.4 0 0 0 24 44Z"
          />
          <path
            fill="#FBBC05"
            d="M12.6 27.4a12.1 12.1 0 0 1 0-7.7v-5.3H5.8a20.4 20.4 0 0 0 0 18.3l6.8-5.3Z"
          />
          <path
            fill="#EA4335"
            d="M24 11.4c3 0 5.6 1 7.7 3l5.8-5.8C34 5.4 29.5 3.5 24 3.5A20.4 20.4 0 0 0 5.8 14.4l6.8 5.3c1.6-4.8 6.1-8.3 11.4-8.3Z"
          />
        </svg>
        <span>Google</span>
      </span>
    );
  return (
    <span className="brand-logo">
      <svg
        width="21"
        height="27"
        viewBox="0 0 24 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        role="img"
        aria-label="DataCamp"
      >
        <path d="M4 2v22l16-8V8L4 16m0 8 16 7" />
      </svg>
      <span>DataCamp</span>
    </span>
  );
}
