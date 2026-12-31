import { useId } from 'react'
import './ArcticBackground.css'

function ArcticBackground() {
  const id = useId()

  return (
    <div className="arctic-background" aria-hidden="true">
      <div className="arctic-background__stars">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            key={index}
            className="arctic-background__star"
            style={{ left: `${(index * 37 + 7) % 100}%`, top: `${(index * 19 + 5) % 48}%`, '--delay': `${-index * 0.7}s` }}
          />
        ))}
      </div>
      <div className="arctic-background__moon" />
      <div className="arctic-background__aurora arctic-background__aurora--green" />
      <div className="arctic-background__aurora arctic-background__aurora--violet" />
      <svg className="arctic-background__landscape" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id={`${id}-mountain`} x1="0" y1="0" x2="0.2" y2="1">
            <stop stopColor="#d9eff8" />
            <stop offset="1" stopColor="#689ab9" />
          </linearGradient>
          <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#82bacb" />
            <stop offset="1" stopColor="#c6e8ed" />
          </linearGradient>
          <linearGradient id={`${id}-snow`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#f5fbff" />
            <stop offset="1" stopColor="#c4dfed" />
          </linearGradient>
        </defs>
        {/* Distant peaks and their shaded ice faces. */}
        <path d="M0 620 L110 475 L181 530 L290 375 L407 553 L493 493 L630 644 L793 563 L901 610 L1070 403 L1189 535 L1308 455 L1440 590 V1000 H0 Z" fill="#81a8c3" opacity=".55" />
        <path d="M0 715 L125 582 L203 629 L346 450 L470 642 L554 586 L732 742 L886 650 L1011 487 L1094 570 L1182 391 L1310 582 L1440 528 V1000 H0 Z" fill={`url(#${id}-mountain)`} />
        <path d="M203 629 L346 450 L314 592 L364 559 L405 633 L346 603 L301 637 L279 600 Z M886 650 L1011 487 L984 586 L1021 565 L1052 624 L1001 604 L963 635 L950 603 Z M1094 570 L1182 391 L1158 532 L1193 501 L1245 578 L1193 555 L1158 581 L1139 547 Z" fill="#edf8ff" opacity=".9" />
        <path d="M346 450 L470 642 L405 633 L364 559 L314 592 Z M1182 391 L1310 582 L1245 578 L1193 501 L1158 532 Z" fill="#779fbf" opacity=".45" />
        {/* Calm water and a faint reflection of the northern lights. */}
        <path d="M0 735 Q320 704 720 744 Q1120 708 1440 731 V1000 H0 Z" fill={`url(#${id}-water)`} />
        <g className="arctic-background__reflection" fill="none" stroke="#c4f5e8" strokeLinecap="round">
          <path d="M880 762 H1160 M922 782 H1230 M845 807 H1135 M950 836 H1275 M876 868 H1170" strokeWidth="4" />
          <path d="M135 765 H330 M182 794 H395 M107 828 H343" strokeWidth="2" />
        </g>
        <g className="arctic-background__ice">
          <path d="M1030 839 L1092 820 L1182 830 L1210 849 L1120 864 Z" fill="#edf9fd" />
          <path d="M1030 839 L1120 864 L1210 849 L1186 866 L1117 877 L1048 854 Z" fill="#94c3d7" />
          <path d="M218 785 L257 773 L312 780 L329 791 L273 802 Z" fill="#e6f6fc" />
        </g>
        {/* Snow banks frame the form while leaving the middle of the scene open. */}
        <path d="M0 798 Q85 760 183 805 Q259 849 367 838 L490 1000 H0 Z" fill={`url(#${id}-snow)`} />
        <path d="M1440 775 Q1327 755 1252 824 Q1162 887 1040 868 L925 1000 H1440 Z" fill={`url(#${id}-snow)`} />
        <path d="M0 933 Q184 874 369 936 Q555 990 745 953 Q986 914 1136 947 Q1318 898 1440 927 V1000 H0 Z" fill="#edf7fc" />
        <path d="M0 938 Q183 892 340 938 M1165 948 Q1320 915 1440 931" fill="none" stroke="#d7e9f3" strokeWidth="3" />
      </svg>
      <div className="arctic-background__snow">
        {Array.from({ length: 32 }, (_, index) => (
          <span
            key={index}
            className="arctic-background__snowflake"
            style={{
              left: `${(index * 41 + 3) % 100}%`,
              '--size': `${2 + index % 4}px`,
              '--duration': `${12 + index % 6 * 3}s`,
              '--delay': `${-index * 2.3}s`,
              '--drift': `${index % 2 ? -65 : 85}px`
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default ArcticBackground
