// stc-website-sanity/schemas/siteConfig.ts
import {defineField, defineType} from 'sanity'
import {withTranslations, IS_MUSICIAN_STUDIO} from './i18n'

const modeOptions = [
  {title: 'Original Colors', value: 'original'},
  {title: 'White (Flat)', value: 'white'},
  {title: 'Black (Flat)', value: 'black'},
  {title: 'Contrast (Difference)', value: 'contrast'},
  {title: 'Liquid Metal (Overlay)', value: 'liquid'},
  {title: 'Apple Glass (Blur/Glow)', value: 'glass'},
  {title: 'RGB (Chromatic)', value: 'rgb'},
  {title: 'Custom Color (Solid)', value: 'custom'},
];

const showGranular = ({parent}: any) => {
    const dMode = parent?.filterModeDesktop;
    const mMode = parent?.filterModeMobile;
    return ['custom', 'liquid'].includes(dMode) || ['custom', 'liquid'].includes(mMode);
};

const blendModeOptions = [
  {title: 'Normal', value: 'normal'},
  {title: 'Darken (Abdunkeln)', value: 'darken'},
  {title: 'Multiply (Multiplizieren)', value: 'multiply'},
  {title: 'Color Burn (Farbig nachbelichten)', value: 'color-burn'},
  {title: 'Lighten (Aufhellen)', value: 'lighten'},
  {title: 'Screen (Negativ Multiplizieren)', value: 'screen'},
  {title: 'Color Dodge (Farbig abwedeln)', value: 'color-dodge'},
  {title: 'Overlay (Ineinanderkopieren)', value: 'overlay'},
  {title: 'Soft Light (Weiches Licht)', value: 'soft-light'},
  {title: 'Hard Light (Hartes Licht)', value: 'hard-light'},
  {title: 'Difference (Differenz)', value: 'difference'},
  {title: 'Exclusion (Ausschluss)', value: 'exclusion'},
  {title: 'Hue (Farbton)', value: 'hue'},
  {title: 'Saturation (Sättigung)', value: 'saturation'},
  {title: 'Color (Farbe)', value: 'color'},
  {title: 'Luminosity (Luminanz)', value: 'luminosity'},
]

const breakpoints = [
  { key: 'Desktop', title: '1. Big Screen (> 1600px)' },
  { key: 'Laptop', title: '2. Laptop / Mid (1025px - 1600px)' },
  { key: 'TabletLandscape', title: '3. Tablet Landscape (901px - 1024px)' },
  { key: 'TabletPortrait', title: '4. Tablet Portrait (769px - 900px)' },
  { key: 'MobileLandscape', title: '5. Mobile Landscape Big' },
  { key: 'MobileLandscapeSmall', title: '6. Mobile Landscape Small' },
  { key: 'MobilePortrait', title: '7. Mobile Portrait Big (376px - 768px)' },
  { key: 'MobilePortraitSmall', title: '8. Mobile Portrait Small (≤ 375px)' }, 
];

const createGlobalTypographyFields = (prefix: string, fieldset: string) => {
    const fields: any[] = [];
    fields.push(defineField({ name: `${prefix}Font`, title: 'Font Family', type: 'reference', to: [{type: 'fontResource'}], description: 'Select a font from the Font Resources.', fieldset }));
    fields.push(defineField({ name: `${prefix}Color`, title: 'Color (Default)', type: 'string', fieldset }));
    fields.push(defineField({ name: `${prefix}UnderlineThickness`, title: 'Underline Thickness', type: 'string', description: 'e.g., 1px, 0.05em. Controls link underline weight.', fieldset }));
    fields.push(defineField({ name: `${prefix}UnderlineOffset`, title: 'Underline Offset', type: 'string', description: 'e.g., 4px, 0.2em. Distance from text to the line.', fieldset }));
    breakpoints.forEach(bp => {
        fields.push(defineField({ name: `${prefix}Size${bp.key}`, title: `Size - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({ name: `${prefix}LineHeight${bp.key}`, title: `Line Height - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({ name: `${prefix}LetterSpacing${bp.key}`, title: `Letter Spacing - ${bp.title}`, type: 'string', description: 'e.g., "-0.05em", "2px"', fieldset })); 
    });
    return fields;
};

const linkAnnotation = {
  name: 'link', title: 'External URL', type: 'object',
  fields: [
    defineField({
      title: 'URL', 
      name: 'href', 
      type: 'url',
      validation: Rule => Rule.uri({
        scheme: ['http', 'https', 'mailto', 'tel'],
        allowRelative: true
      })
    }),
    defineField({title: 'Link Label', name: 'linkText', type: 'string'}),
    defineField({title: 'Open in new tab', name: 'blank', type: 'boolean', initialValue: false}),
  ],
};
const internalLinkAnnotation = {
  name: 'internalLink', title: 'Internal Link (Go To)', type: 'object', icon: () => '🔗', 
  fields: [
    defineField({name: 'targetSection', title: 'Target Section ID', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'targetProject', title: 'Target Project Key (Optional)', type: 'string'}),
  ],
};

const customBlockEditor = [
  {
    type: 'block',
    styles: [
      {title: 'Normal', value: 'normal'},
      {title: 'H1', value: 'h1'},
      {title: 'H2', value: 'h2'},
      {title: 'H3', value: 'h3'},
      {title: 'H4', value: 'h4'},
      {title: 'H5', value: 'h5'},
      {title: 'Quote', value: 'blockquote'},
    ],
    lists: [],
    marks: { decorators: [{title: 'Strong', value: 'strong'}, {title: 'Emphasis', value: 'em'}, {title: 'Underline', value: 'underline'}], annotations: [linkAnnotation, internalLinkAnnotation] },
  },
  {type: 'customSpacing'}
];

const createResponsiveFields = (prefix: string, titlePrefix: string, fieldset: string, type: 'ui' | 'logo') => {
  const fields: any[] = []; 
  breakpoints.forEach(bp => {
      const defaultScale = type === 'logo' ? 25 : 100;
      const defaultTop = type === 'logo' ? '2rem' : undefined;
      fields.push(defineField({ name: `${prefix}Scale${bp.key}`, title: `${titlePrefix} Scale - ${bp.title}`, type: 'number', initialValue: defaultScale, fieldset }));
      fields.push(defineField({ name: `${prefix}Top${bp.key}`, title: `${titlePrefix} Top Offset - ${bp.title}`, type: 'string', initialValue: defaultTop, fieldset }));
      if (type === 'ui') fields.push(defineField({ name: `${prefix}Right${bp.key}`, title: `${titlePrefix} Right Offset - ${bp.title}`, type: 'string', fieldset }));
  });
  return fields;
};

const createMasterButtonFields = (fieldset: string) => {
    const fields: any[] = [];
    breakpoints.forEach(bp => {
        fields.push(defineField({ name: `masterBtnScale${bp.key}`, title: `Master Button Scale - ${bp.title}`, type: 'number', initialValue: 100, fieldset }));
        fields.push(defineField({ name: `masterBtnDistance${bp.key}`, title: `Master Corner Distance - ${bp.title}`, type: 'string', description: 'e.g., "-1rem" pulls ALL buttons into the corners. "1rem" pushes them towards the center.', initialValue: '0px', fieldset }));
        fields.push(defineField({ name: `masterBtnGap${bp.key}`, title: `Master Media Controls Gap - ${bp.title}`, type: 'string', description: 'Horizontal spacing interval offset between Play and Sound buttons (e.g., "4rem", "50px").', initialValue: '4rem', fieldset }));
    });
    return fields;
};

const createCarouselArrowFields = (fieldset: string) => {
    const fields: any[] = [
        defineField({
            name: 'carouselArrowImage',
            title: 'Carousel Arrow SVG',
            type: 'image',
            fieldset,
            description: 'One arrow for every carousel that turns click arrows on. The right one is rotated 180 degrees. Empty uses a simple chevron. An upload on the carousel replaces this.',
            options: {accept: 'image/svg+xml'},
        }),
        defineField({
            name: 'carouselArrowMode',
            title: 'Carousel Arrow Effect',
            type: 'string',
            fieldset,
            options: {list: modeOptions},
            initialValue: 'original',
            description: 'Same filters as the other buttons. An effect on the carousel replaces this.',
        }),
        defineField({
            name: 'carouselArrowColor',
            title: 'Carousel Arrow Color',
            type: 'string',
            fieldset,
            description: 'Hex, for example #ffffff. On Original this tints the arrow. On Custom Color it is the solid color. A color on the carousel replaces this.',
            hidden: ({parent}) => {
                const mode = parent?.carouselArrowMode || 'original'
                return mode !== 'custom' && mode !== 'original'
            },
        }),
        defineField({
            name: 'carouselArrowBlend',
            title: 'Carousel Arrow Blend',
            type: 'string',
            fieldset,
            options: {list: blendModeOptions},
            initialValue: 'normal',
            description: 'Photoshop mix with the picture behind the arrow. Used when the effect is Original. A blend on the carousel replaces this.',
        }),
    ]
    breakpoints.forEach((bp) => {
        fields.push(defineField({
            name: `carouselArrowSize${bp.key}`,
            title: `Carousel Arrow Size - ${bp.title}`,
            type: 'string',
            fieldset,
            description: 'Examples: 28, 32px, 4vh. A bare number is pixels. Empty on a screen uses Desktop. A size on the carousel replaces this.',
        }))
        fields.push(defineField({
            name: `carouselArrowOffsetLeft${bp.key}`,
            title: `Carousel Arrow Left Offset - ${bp.title}`,
            type: 'string',
            fieldset,
            description: 'Distance from the left border. Empty on a screen uses Desktop, then 24px. A left offset on the carousel replaces this.',
        }))
        fields.push(defineField({
            name: `carouselArrowOffsetRight${bp.key}`,
            title: `Carousel Arrow Right Offset - ${bp.title}`,
            type: 'string',
            fieldset,
            description: 'Distance from the right border. Empty on a screen uses Desktop, then 24px. A right offset on the carousel replaces this.',
        }))
        fields.push(defineField({
            name: `carouselArrowOffsetY${bp.key}`,
            title: `Carousel Arrow Vertical Offset - ${bp.title}`,
            type: 'string',
            fieldset,
            description: 'Moves both arrows off mid height. Positive moves down. Empty on a screen uses Desktop, then centered. A vertical offset on the carousel replaces this.',
        }))
    })
    return fields
}

const createUnifiedButtonFields = (prefix: string, titlePrefix: string, fieldset: string, hasGap: boolean = false) => {
    const fields: any[] = [];
    breakpoints.forEach(bp => {
        fields.push(defineField({ name: `${prefix}Scale${bp.key}`, title: `${titlePrefix} Scale (Override) - ${bp.title}`, type: 'number', description: 'Leave empty to use Master Scale.', fieldset }));
        fields.push(defineField({ 
            name: `${prefix}Offset${bp.key}`, 
            title: `${titlePrefix} Offset (Override) - ${bp.title}`, 
            type: 'string', 
            description: 'Leave empty to use Master Corner Distance. Enter one value to move diagonally, or two values (e.g. "2rem, 1rem") for specific X,Y.', 
            fieldset 
        }));
        if (hasGap) {
            fields.push(defineField({ name: `${prefix}Gap${bp.key}`, title: `${titlePrefix} Gap - ${bp.title}`, type: 'string', initialValue: '4rem', fieldset }));
        }
    });
    return fields;
};

const createExpandedResponsiveFields = (prefix: string, titlePrefix: string, fieldset: string) => {
    const fields: any[] = [];
    breakpoints.forEach(bp => {
        if (prefix === 'filter' || prefix === 'social') fields.push(defineField({ name: `${prefix}Scale${bp.key}`, title: `${titlePrefix} Scale - ${bp.title}`, type: 'number', initialValue: 100, fieldset }));
        
        let topTitle = `${titlePrefix} Top Offset (Move Down) - ${bp.title}`;
        let topDesc: string | undefined = undefined;
        
        if (prefix === 'filter') {
            topTitle = `Gap: Logo to Filters (Margin Top) - ${bp.title}`;
            topDesc = 'Use negative values (e.g. "-2rem", "-30px") to pull the filters UP if the logo has invisible padding.';
        }
        if (prefix === 'grid') {
            topTitle = `Gap: Filters to Grid (Margin Top) - ${bp.title}`;
            topDesc = 'Use negative values (e.g. "-1rem", "-20px") to pull the grid closer to the filters.';
        }
        
        fields.push(defineField({ name: `${prefix}Top${bp.key}`, title: topTitle, type: 'string', description: topDesc, fieldset }));
        
        if (prefix === 'grid' || prefix === 'social' || prefix === 'filter') fields.push(defineField({ name: `${prefix}Gap${bp.key}`, title: `${titlePrefix} Internal Gap - ${bp.title}`, type: 'string', description: 'e.g. "0.8rem" (all sides) or "1rem 0.5rem" (vertical horizontal).', initialValue: prefix === 'filter' ? '0.8rem' : '1.5rem', fieldset }));
        if (prefix === 'filter') fields.push(defineField({ name: `${prefix}Width${bp.key}`, title: `${titlePrefix} Container Max-Width - ${bp.title}`, type: 'string', description: 'e.g., 90%, 800px, 100%', initialValue: bp.key.includes('Mobile') ? '100%' : '90%', fieldset }));
    });
    return fields;
};

const createCaptionFields = (fieldset: string) => {
    const fields: any[] = [];
    breakpoints.forEach(bp => {
        fields.push(defineField({ name: `captionSize${bp.key}`, title: `Font Size - ${bp.title}`, type: 'string', initialValue: '1.05rem', fieldset }));
        fields.push(defineField({ name: `captionLetterSpacing${bp.key}`, title: `Letter Spacing - ${bp.title}`, type: 'string', description: 'e.g. "0.05em"', fieldset }));
        fields.push(defineField({ name: `captionTop${bp.key}`, title: `Top Offset - ${bp.title}`, type: 'string', initialValue: '1.5rem', fieldset }));
        fields.push(defineField({ name: `captionBottom${bp.key}`, title: `Bottom Offset - ${bp.title}`, type: 'string', initialValue: '1.5rem', fieldset }));
        fields.push(defineField({ name: `captionOverlayBottom${bp.key}`, title: `Overlay Bottom Offset - ${bp.title}`, type: 'string', initialValue: '1.5rem', fieldset }));
    });
    return fields;
};

const createGlobalContainerFields = (prefix: string, fieldset: string) => {
    const fields: any[] = [];
    breakpoints.forEach(bp => {
        fields.push(defineField({ name: `${prefix}Width${bp.key}`, title: `Width - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({ name: `${prefix}Height${bp.key}`, title: `Max Height - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({ name: `${prefix}Offset${bp.key}`, title: `Vertical Offset - ${bp.title}`, type: 'string', fieldset }));
    });
    return fields;
};

// -------------------------------------------------------------------------
// NEW: PERFECTLY SEPARATED TEXT AND LOGO CONTROLS
// -------------------------------------------------------------------------
const createCompanyTextPosFields = (fieldset: string) => {
    const fields: any[] = [];
    breakpoints.forEach(bp => {
        // 1. Text Controls (Restored!)
        fields.push(defineField({ name: `companyTextWidth${bp.key}`, title: `Text Width - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({ name: `companyTextTop${bp.key}`, title: `Text Top Offset - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({ name: `companyTextLeft${bp.key}`, title: `Text Left Offset - ${bp.title}`, type: 'string', fieldset }));
        fields.push(defineField({
            name: `companyTextAlign${bp.key}`,
            title: `Text Alignment - ${bp.title}`,
            type: 'string',
            description: 'Alignment of the text inside the text box. Empty uses the Desktop value, and left if that is empty too.',
            options: { list: [{title: 'Left', value: 'left'}, {title: 'Center', value: 'center'}, {title: 'Right', value: 'right'}], layout: 'radio', direction: 'horizontal' },
            fieldset
        }));
        
        // 2. Logo Controls (New!)
        fields.push(defineField({ 
            name: `companyLogoAlign${bp.key}`, 
            title: `Logo Alignment - ${bp.title}`, 
            type: 'string', 
            options: { list: [{title: 'Left', value: 'flex-start'}, {title: 'Center', value: 'center'}, {title: 'Right', value: 'flex-end'}] }, 
            initialValue: 'flex-start', 
            fieldset 
        }));
        fields.push(defineField({ 
            name: `companyLogoOffsetX${bp.key}`, 
            title: `Logo Horizontal Offset (X) - ${bp.title}`, 
            type: 'string', 
            description: 'e.g. 5vw, -20px. Nudges the logo left/right from its aligned position.', 
            fieldset 
        }));
        fields.push(defineField({
            name: `companyLogoScale${bp.key}`,
            title: `Logo Scale (vw Width value) - ${bp.title}`,
            type: 'number',
            description: 'Independent layout size percentage inside panel (Default 25 for 25vw width).',
            initialValue: 25,
            validation: Rule => Rule.min(0).max(100),
            fieldset
        }));
        fields.push(defineField({
            name: `companyLogoTop${bp.key}`,
            title: `Logo Top Offset - ${bp.title}`,
            type: 'string',
            description: 'Vertical spacing distance from screen top frame boundary (Default: 2rem).',
            initialValue: '2rem',
            fieldset
        }));
    });
    return fields;
};
// -------------------------------------------------------------------------

const showCookieBtnGranular = ({parent}: any) => {
    const dMode = parent?.btnModeDesktop;
    const mMode = parent?.btnModeMobile;
    return ['custom', 'liquid'].includes(dMode) || ['custom', 'liquid'].includes(mMode);
};

const navigationHintFields = () => {
    const styleList = [
        {title: 'H1', value: 'h1'}, {title: 'H2', value: 'h2'}, {title: 'H3', value: 'h3'},
        {title: 'H4', value: 'h4'}, {title: 'H5', value: 'h5'}, {title: 'Normal', value: 'normal'},
    ];
    const text = (name: string, title: string, initialValue: string, fieldset?: string) =>
        defineField({name, title, type: 'string', initialValue, ...(fieldset ? {fieldset} : {})});
    return [
        defineField({name: 'isActive', title: 'Enable Navigation Hint', type: 'boolean', initialValue: true}),
        defineField({
            name: 'delay',
            title: 'Delay after cookie popup (ms)',
            type: 'number',
            initialValue: 600,
            description: 'Milliseconds after the cookie popup closes. If the cookie popup is off, counted from page load.',
            validation: (Rule) => Rule.min(0),
        }),
        defineField({
            name: 'actionStyle',
            title: 'Text Style: Action line (e.g. "Scroll down")',
            type: 'string',
            options: {list: styleList},
            initialValue: 'h5',
        }),
        defineField({
            name: 'meaningStyle',
            title: 'Text Style: Meaning line (e.g. "Project depth")',
            type: 'string',
            options: {list: styleList},
            initialValue: 'normal',
        }),
        defineField({name: 'enableSizeFineTune', title: 'Fine-tune text sizes per device', type: 'boolean', initialValue: false, description: 'Override the sizes of the two text lines. Empty fields fall back (small phone → phone → desktop).'}),
        ...breakpoints.flatMap((bp) => [
            defineField({name: `actionSize${bp.key}`, title: `Action line size - ${bp.title}`, type: 'string', description: 'e.g. 1.25rem', hidden: ({parent}) => !parent?.enableSizeFineTune}),
            defineField({name: `meaningSize${bp.key}`, title: `Meaning line size - ${bp.title}`, type: 'string', description: 'e.g. 1rem', hidden: ({parent}) => !parent?.enableSizeFineTune}),
        ]),
        defineField({name: 'textColor', title: 'Text Color', type: 'string', description: 'Hex, e.g. #ffffff. Empty = text color of the cookie popup.'}),
        defineField({name: 'arrowColor', title: 'Arrow Color', type: 'string', description: 'Hex. Empty = same as text color.'}),
        defineField({name: 'itemGap', title: 'Gap between the three items', type: 'string', initialValue: '2.5rem', description: 'e.g. 2.5rem, 40px'}),
        ...withTranslations(text('scrollAction', 'Scroll: Action', 'Scroll down')),
        ...withTranslations(text('scrollMeaning', 'Scroll: Meaning', 'Project depth')),
        ...withTranslations(text('nextActionMobile', 'Next: Action (touch devices)', 'Swipe left')),
        ...withTranslations(text('nextActionDesktop', 'Next: Action (mouse)', 'Click right')),
        ...withTranslations(text('nextMeaning', 'Next: Meaning', 'Next project')),
        ...withTranslations(text('prevActionMobile', 'Previous: Action (touch devices)', 'Swipe right')),
        ...withTranslations(text('prevActionDesktop', 'Previous: Action (mouse)', 'Click left')),
        ...withTranslations(text('prevMeaning', 'Previous: Meaning', 'Previous project')),
        ...withTranslations(text('buttonText', 'Button Text', 'Got it')),
    ];
};

const cookieConsentFields = () => {
    const sizeFields: any[] = [];
    const btnSizeFields: any[] = [];
    breakpoints.forEach((bp) => {
        sizeFields.push(defineField({
            name: `width${bp.key}`,
            title: `Width - ${bp.title}`,
            type: 'string',
            description: 'e.g. 28rem, 80vw, 420px',
            hidden: ({parent}) => !parent?.enableSizeFineTune,
        }));
        sizeFields.push(defineField({
            name: `maxHeight${bp.key}`,
            title: `Max Height - ${bp.title}`,
            type: 'string',
            hidden: ({parent}) => !parent?.enableSizeFineTune,
        }));
        btnSizeFields.push(defineField({
            name: `btnScale${bp.key}`,
            title: `Button Scale - ${bp.title}`,
            type: 'number',
            initialValue: 100,
            hidden: ({parent}) => !parent?.enableBtnFineTune,
        }));
        btnSizeFields.push(defineField({
            name: `btnGap${bp.key}`,
            title: `Button Gap - ${bp.title}`,
            type: 'string',
            initialValue: '0.8rem',
            hidden: ({parent}) => !parent?.enableBtnFineTune,
        }));
    });

    return [
        defineField({name: 'isActive', title: 'Enable Cookie Popup', type: 'boolean', initialValue: true}),
        defineField({
            name: 'delay',
            title: 'Entry Delay (ms)',
            type: 'number',
            initialValue: 2000,
            description: 'Milliseconds before the popup appears.',
            validation: (Rule) => Rule.min(0),
        }),
        defineField({
            name: 'entryStyle',
            title: 'Entry Style',
            type: 'string',
            options: {
                list: [
                    {title: 'Fade In', value: 'fade'},
                    {title: 'Hard Popup', value: 'hard'},
                    {title: 'Scale In', value: 'scale'},
                ],
                layout: 'radio',
            },
            initialValue: 'fade',
        }),
        ...withTranslations(defineField({
            name: 'text',
            title: 'Consent Text',
            type: 'array',
            of: customBlockEditor,
        })),
        ...withTranslations(defineField({name: 'acceptLabel', title: 'Accept button text', type: 'string', description: 'Empty = "Accept".'})),
        ...withTranslations(defineField({name: 'declineLabel', title: 'Decline button text', type: 'string', description: 'Empty = "Decline".'})),
        defineField({name: 'enableTextSizeFineTune', title: 'Fine-tune text size per device', type: 'boolean', initialValue: false, description: 'Overrides the size of the consent text (whatever text style is used). Empty fields fall back (small → big → desktop).'}),
        ...breakpoints.map((bp) => defineField({name: `textSize${bp.key}`, title: `Text size - ${bp.title}`, type: 'string', description: 'e.g. 1.5rem', hidden: ({parent}) => !parent?.enableTextSizeFineTune})),
        defineField({
            name: 'surfacePadding',
            title: 'Surface Padding',
            type: 'number',
            initialValue: 40,
            description: 'Padding inside the popup container in pixels.',
            validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'backgroundColor',
          title: 'Background Color',
          type: 'string',
          description: 'Used when no background media is set.',
      }),
      defineField({
          name: 'backgroundOpacity',
          title: 'Background Opacity',
          type: 'number',
          description: '0.0 to 1.0 (e.g. 0.85). Controls transparency of the background color.',
          validation: Rule => Rule.min(0).max(1),
          initialValue: 1,
      }),
      defineField({
        name: 'textColor',
        title: 'Text Color',
        type: 'string',
        description: 'Fallback text color (defaults to black, or white if an effect is active).',
    }),
    defineField({
        name: 'popupWidth',
        title: 'Popup Width',
        type: 'string',
        description: 'e.g., 600px, 40vw, 80%. Controls the overall width of the popup box. Leave blank for default.',
    }),
    defineField({name: 'textModeDesktop', title: 'Text Effect Mode (Desktop)', type: 'string', options: { list: modeOptions }, initialValue: 'original'}),
    defineField({name: 'textColorDesktop', title: 'Text Effect Color (Desktop)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.textModeDesktop)}),
    defineField({name: 'textModeMobile', title: 'Text Effect Mode (Mobile)', type: 'string', options: { list: modeOptions }, initialValue: 'original'}),
    defineField({name: 'textColorMobile', title: 'Text Effect Color (Mobile)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.textModeMobile)}),
    defineField({name: 'backgroundMedia', title: 'Background Media', type: 'mediaItem', options: {collapsible: true, collapsed: true}}),
            defineField({
            name: 'filterEffect',
            title: 'Filter Effect',
            type: 'string',
            options: {list: modeOptions},
            initialValue: 'original',
            description: 'Surface filter. Same list as logo / button modes.',
        }),
        defineField({
            name: 'enableSizeFineTune',
            title: 'Fine-tune Size (8 breakpoints)',
            type: 'boolean',
            initialValue: false,
            description: 'Off = CSS defaults. On = width and max-height per device.',
        }),
        ...sizeFields,
        defineField({
            name: 'cornerStyle',
            title: 'Corners',
            type: 'string',
            options: {
                list: [
                    {title: 'Sharp', value: 'sharp'},
                    {title: 'Round', value: 'round'},
                ],
                layout: 'radio',
            },
            initialValue: 'sharp',
        }),
        defineField({
            name: 'enableCornerFineTune',
            title: 'Fine-tune Corner Radius',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'cornerRadius',
            title: 'Corner Radius',
            type: 'string',
            description: 'e.g. 12px, 1rem. Used when Round is selected or fine-tune is on.',
            hidden: ({parent}) => parent?.cornerStyle !== 'round' && !parent?.enableCornerFineTune,
        }),
        defineField({
            name: 'enableShadow',
            title: 'Drop Shadow',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
          name: 'shadowIntensity',
          title: 'Shadow Intensity',
          type: 'number',
          initialValue: 40,
          description: '0–100. Maps to shadow opacity.',
          hidden: ({parent}) => !parent?.enableShadow,
          validation: (Rule) => Rule.min(0).max(100),
      }),
      defineField({
          name: 'shadowColor',
          title: 'Shadow Color',
          type: 'string',
          description: 'e.g., #000000. Required if Drop Shadow is enabled.',
          hidden: ({parent}) => !parent?.enableShadow,
      }),
      defineField({
          name: 'shadowDistance',
          title: 'Shadow Distance',
            type: 'string',
            initialValue: '16px',
            description: 'Offset from the popup, e.g. 12px, 1.5rem.',
            hidden: ({parent}) => !parent?.enableShadow,
        }),
        defineField({
            name: 'btnModeDesktop',
            title: 'Button Mode (Desktop)',
            type: 'string',
            options: {list: modeOptions},
            initialValue: 'black',
        }),
        defineField({
            name: 'btnColorDesktop',
            title: 'Button Color (Desktop)',
            type: 'string',
            hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.btnModeDesktop),
        }),
        defineField({
            name: 'btnModeMobile',
            title: 'Button Mode (Mobile)',
            type: 'string',
            options: {list: modeOptions},
            initialValue: 'black',
        }),
        defineField({
            name: 'btnColorMobile',
            title: 'Button Color (Mobile)',
            type: 'string',
            hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.btnModeMobile),
        }),
        defineField({
            name: 'enableBtnFineTune',
            title: 'Fine-tune Button Scale & Gap (8 breakpoints)',
            type: 'boolean',
            initialValue: false,
        }),
        ...btnSizeFields,
        defineField({name: 'btnDesktopNormalText', title: 'Desktop Normal Text', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopNormalBorder', title: 'Desktop Normal Border', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopNormalBg', title: 'Desktop Normal BG (Mix Color)', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopNormalOpacity', title: 'Desktop Normal BG Opacity', type: 'number', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopActiveText', title: 'Desktop Active Text', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopActiveTextOpacity', title: 'Desktop Active Text Opacity', type: 'number', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopActiveKnockout', title: 'Desktop Active Knockout (Transparent Text)', type: 'boolean', initialValue: false, hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopActiveBorder', title: 'Desktop Active Border', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopActiveBg', title: 'Desktop Active BG', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnDesktopActiveOpacity', title: 'Desktop Active BG Opacity', type: 'number', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileNormalText', title: 'Mobile Normal Text', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileNormalBorder', title: 'Mobile Normal Border', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileNormalBg', title: 'Mobile Normal BG (Mix Color)', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileNormalOpacity', title: 'Mobile Normal BG Opacity', type: 'number', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileActiveText', title: 'Mobile Active Text', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileActiveTextOpacity', title: 'Mobile Active Text Opacity', type: 'number', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileActiveKnockout', title: 'Mobile Active Knockout (Transparent Text)', type: 'boolean', initialValue: false, hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileActiveBorder', title: 'Mobile Active Border', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileActiveBg', title: 'Mobile Active BG', type: 'string', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
        defineField({name: 'btnMobileActiveOpacity', title: 'Mobile Active BG Opacity', type: 'number', hidden: ({parent}) => !showCookieBtnGranular({parent})}),
    ];
};

export default defineType({
  name: 'siteConfig',
  title: 'Site Configuration',
  type: 'document',
  fieldsets: [
    {name: 'navConfig', title: 'Project Navigation & Loading', options: {collapsible: true, collapsed: true}},
    {name: 'siteProfileConfig', title: 'Site Profile, Languages & Search Engines', options: {collapsible: true, collapsed: true}},
    {name: 'identityConfig', title: 'Studio Identity (SEO / AIO)', options: {collapsible: true, collapsed: true}},
    {name: 'artistConfig', title: 'Artist Identity & Booking (SEO / AIO)', options: {collapsible: true, collapsed: true}, hidden: !IS_MUSICIAN_STUDIO},
    {name: 'oremConfig', title: 'Company Logo Settings', options: {collapsible: true, collapsed: true}},
    {name: 'globalButtonConfig', title: 'Global Button Settings', options: {collapsible: true, collapsed: true}},
    {name: 'companyConfig', title: 'Company Text (+)', options: {collapsible: true, collapsed: true}},
    {name: 'fontConfig', title: 'Global Font Providers (Deprecated - Use Font Resource)', options: {collapsible: true, collapsed: true}}, 
    {name: 'audioConfig', title: 'Audio Settings (Global)', options: {collapsible: true, collapsed: true}},
    {name: 'paddingConfig', title: 'Padding Settings (Mobile/Tablet)', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalH1', title: 'Global Typography: H1', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalH2', title: 'Global Typography: H2', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalH3', title: 'Global Typography: H3', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalH4', title: 'Global Typography: H4', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalH5', title: 'Global Typography: H5', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalNormal', title: 'Global Typography: Normal Text', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalSmall', title: 'Global Typography: Small (labels)', description: 'Very small text such as the role labels in the credits marquee (Designer, Creative Director…). Font, size, line height and letter spacing per screen size. Empty keeps the old size (45% of the marquee names).', options: {collapsible: true, collapsed: true}},
    {name: 'typeGlobalQuote', title: 'Global Typography: Quote', description: 'Font, size, line height and letter spacing per screen size. Empty inherits.', options: {collapsible: true, collapsed: true}},
    {name: 'thumbHoverConfig', title: 'Overview Thumbnails: Hover', description: 'The layer that appears over a thumbnail on hover, under the project title.', options: {collapsible: true, collapsed: true}},
    {name: 'captionConfig', title: 'Global Caption Settings', description: 'Size, letter spacing and offsets per screen size. Empty keeps the default.', options: {collapsible: true, collapsed: true}},

    {name: 'containerConfigT', title: 'T: Typography, fullscreen 1', description: 'Width, max height and vertical offset per screen size. Empty keeps the default.', options: {collapsible: true, collapsed: true}},
    {name: 'containerConfigTNew', title: 'T: Typography, fullscreen 2', description: 'Width, max height and vertical offset per screen size. Empty keeps the default.', options: {collapsible: true, collapsed: true}},
    {name: 'containerConfigLong', title: 'T: Typography, fullscreen scroll', description: 'Width, max height and vertical offset per screen size. Empty keeps the default.', options: {collapsible: true, collapsed: true}},
    {name: 'modularConfigP', title: 'P: Multiple media, free ratio', description: 'Defaults for the line layouts on phones. Each section can override them in its Modular Grid Settings.', options: {collapsible: true, collapsed: true}},

    {name: 'thumbnailConfig', title: 'Project Thumbnails (Hover & Text Effects)', options: {collapsible: true, collapsed: true}},
    {name: 'thumbnailOverviewConfig', title: 'Thumbnail Overview', options: {collapsible: true, collapsed: true}},

    {name: 'socialConfig', title: 'Social Icons', options: {collapsible: true, collapsed: true}},
    {name: 'infoConfig', title: 'Info Columns (Positioning)', options: {collapsible: true, collapsed: true}},
        
    {name: 'filterConfig', title: 'Filter Buttons (Global)', options: {collapsible: true, collapsed: true}}, 
    {name: 'filterPosConfig', title: 'Layout & Positioning (Global, Advanced)', options: {collapsible: true, collapsed: true}}, 
    {name: 'cookieConfig', title: 'Cookie Consent', options: {collapsible: true, collapsed: true}},
    {name: 'navHintConfig', title: 'Navigation Hint (first visit)', options: {collapsible: true, collapsed: true}},
    {name: 'presentationConfig', title: 'Presentation (private client portfolios)', options: {collapsible: true, collapsed: true}},
  ],
  fields: [
    defineField({name: 'title', title: 'Site Title', type: 'string', initialValue: 'Global Settings'}),
    defineField({name: 'selectedProjects', title: 'Project Selection & Order', type: 'array', of: [{type: 'reference', to: [{type: 'project'}]}], fieldset: 'navConfig'}),
    defineField({name: 'randomizeProjects', title: 'Randomize Project Order', type: 'boolean', initialValue: false, fieldset: 'navConfig'}),
    defineField({
      name: 'legalName',
      title: 'Legal / Studio Name',
      type: 'string',
      description: 'Registered company name, e.g. Mokum GmbH. Written as legalName in JSON-LD; the brand name (NOUM) stays the Organization name.',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'founderName',
      title: 'Founder',
      type: 'string',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'primaryDomain',
      title: 'Primary Domain',
      type: 'url',
      description: 'Canonical origin with protocol. Leave blank to use VITE_SITE_URL from the env switcher.',
      fieldset: 'identityConfig',
      validation: (Rule) => Rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'sameAs',
      title: 'SameAs URLs',
      type: 'array',
      of: [{type: 'url'}],
      description: 'Official profiles (Instagram, LinkedIn, Vimeo, etc.) for Knowledge Graph / AIO.',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO (Homepage)',
      type: 'seoObject',
      fieldset: 'identityConfig',
    }),
    ...withTranslations(defineField({
      name: 'studioSummary',
      title: 'Studio Summary (for search and AI)',
      type: 'text',
      rows: 6,
      description: 'A concentrate of the studio: what NOUM does, for whom, and what it won. Plain sentences, 300–1200 characters. Used in JSON-LD (Organization description), the crawler text of the home page and llms.txt. Not shown on the visible site.',
      fieldset: 'identityConfig',
      validation: (Rule) => Rule.max(2000),
    })),
    defineField({
      name: 'disciplines',
      title: 'Disciplines',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'What the studio is known for, e.g. Branding, Naming, Logo design, Packaging design, Fashion. Becomes "knowsAbout" in JSON-LD.',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'keyClients',
      title: 'Key Clients',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Clients with public recognition, e.g. Andreas Caminada, Schloss Schauenstein, IGNIV, Globus.',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'studioAwards',
      title: 'Awards (all)',
      type: 'array',
      of: [{type: 'awardItem'}],
      description: 'Every award of the studio. Each project also has its own Awards list.',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'studioPress',
      title: 'Press (all)',
      type: 'array',
      of: [{type: 'pressItem'}],
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      fieldset: 'identityConfig',
    }),
    defineField({
      name: 'postalAddress',
      title: 'Postal Address',
      type: 'object',
      fieldset: 'identityConfig',
      fields: [
        defineField({name: 'streetAddress', title: 'Street', type: 'string'}),
        defineField({name: 'postalCode', title: 'Postal Code', type: 'string'}),
        defineField({name: 'addressLocality', title: 'Town', type: 'string'}),
        defineField({name: 'addressRegion', title: 'Region / Canton', type: 'string'}),
        defineField({name: 'addressCountry', title: 'Country (2-letter code)', type: 'string', description: 'e.g. CH'}),
      ],
    }),

    // --- SITE PROFILE, LANGUAGES, SEARCH ENGINES (shared code; each site sets its own values) ---
    defineField({
      name: 'siteProfile',
      title: 'Site Profile',
      type: 'string',
      fieldset: 'siteProfileConfig',
      options: {list: [{title: 'Studio / company (NOUM, OREM)', value: 'studio'}, {title: 'Musician / artist (one person)', value: 'musician'}], layout: 'radio'},
      initialValue: 'studio',
      description: 'Decides the structured data for Google and AI tools: Organization + projects (studio), or Person + concerts + recordings (musician). Empty = studio.',
    }),
    defineField({
      name: 'allowSearchEngines',
      title: 'Allow search engines',
      type: 'boolean',
      fieldset: 'siteProfileConfig',
      description: 'Off = robots.txt says Disallow and every page carries noindex (use before launch). Empty counts as on. Needs a Retry deployment in Cloudflare.',
    }),
    defineField({
      name: 'languages',
      title: 'Languages',
      type: 'array',
      of: [{type: 'string'}],
      fieldset: 'siteProfileConfig',
      options: {list: [{title: 'English', value: 'en'}, {title: 'German', value: 'de'}, {title: 'French', value: 'fr'}, {title: 'Italian', value: 'it'}, {title: 'Spanish', value: 'es'}, {title: 'Chinese (simplified)', value: 'zh'}, {title: 'Romansh', value: 'rm'}]},
      description: 'First = main language at "/". Others get their own addresses (/de/...), hreflang links and the language button. Empty = English only. Texts need the matching translation fields in the Studio (set by SANITY_STUDIO_LANGUAGES in the site .env).',
    }),
    defineField({
      name: 'countryLanguages',
      title: 'Default language by country (first visit)',
      type: 'array',
      fieldset: 'siteProfileConfig',
      hidden: ({parent}: any) => !(Array.isArray(parent?.languages) && parent.languages.length > 1),
      description: 'Visitors from these countries are sent once to this language on their first visit (never search engines, never after they chose a language with the button). Example: CH -> de.',
      of: [{
        type: 'object',
        name: 'countryLanguage',
        fields: [
          defineField({name: 'country', title: 'Country (2-letter code)', type: 'string', description: 'e.g. CH'}),
          defineField({name: 'language', title: 'Language', type: 'string', description: 'e.g. de'}),
        ],
        preview: {select: {title: 'country', subtitle: 'language'}},
      }],
    }),
    defineField({
      name: 'languageButton',
      title: 'Language Button (bommel)',
      type: 'object',
      fieldset: 'siteProfileConfig',
      hidden: ({parent}: any) => !(Array.isArray(parent?.languages) && parent.languages.length > 1),
      description: 'Round button bottom right (left of the fullscreen button when that one shows, with the same gap as the play and sound buttons). Look, size and effects come from Global Button Settings → Media Controls (Play & Sound).',
      fields: [
        defineField({name: 'isActive', title: 'Show the language button', type: 'boolean', initialValue: true}),
        defineField({
          name: 'labels',
          title: 'Button letters',
          type: 'array',
          description: 'Letter shown for each language, e.g. en -> E, de -> D. Empty = first letter of the language code.',
          of: [{type: 'object', name: 'languageLabel', fields: [
            defineField({name: 'language', title: 'Language', type: 'string'}),
            defineField({name: 'label', title: 'Letter(s)', type: 'string'}),
          ], preview: {select: {title: 'label', subtitle: 'language'}}}],
        }),
        defineField({name: 'showTarget', title: 'Show the language you switch TO (instead of the current one)', type: 'boolean', initialValue: true}),
        defineField({name: 'gapRatio', title: 'Gap between language buttons', type: 'number', description: 'Share of the gap between the play and sound buttons, e.g. 0.75 = three quarters, 0.5 = half. Empty = 0.75. Used when more than 2 languages open as a ring.', validation: (Rule) => Rule.min(0).max(3)}),
      ],
    }),

    // --- ARTIST IDENTITY (only for Site Profile = musician; shown only in a musician Studio) ---
    defineField({name: 'alternateNames', title: 'Other names', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}, fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO, description: 'Stage name, spelling variants.'}),
    defineField({name: 'artistRoles', title: 'Roles', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}, fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO, description: 'e.g. Singer, Musician. Becomes jobTitle in JSON-LD.'}),
    defineField({name: 'voiceType', title: 'Voice type', type: 'string', fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO, description: 'e.g. Baritone'}),
    defineField({name: 'genres', title: 'Genres', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}, fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO}),
    defineField({name: 'instruments', title: 'Instruments', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}, fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO}),
    defineField({name: 'portrait', title: 'Portrait (share image)', type: 'image', options: {hotspot: true}, fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO, description: 'Photo of the artist. Used as image in JSON-LD and, if no other is set, as share image (cut to 1200x630 JPG).'}),
    defineField({
      name: 'booking',
      title: 'Booking contact',
      type: 'object',
      fieldset: 'artistConfig',
      hidden: !IS_MUSICIAN_STUDIO,
      description: 'Shown first in llms.txt and as contactPoint "booking" in JSON-LD.',
      fields: [
        defineField({name: 'email', title: 'Booking email', type: 'string'}),
        defineField({name: 'phone', title: 'Booking phone', type: 'string'}),
        defineField({name: 'agentName', title: 'Agent (person)', type: 'string'}),
        defineField({name: 'agentOrganization', title: 'Agency', type: 'string'}),
        defineField({name: 'agentEmail', title: 'Agent email', type: 'string'}),
        defineField({name: 'agentPhone', title: 'Agent phone', type: 'string'}),
        defineField({name: 'region', title: 'Region covered', type: 'string', description: 'e.g. Switzerland, Europe'}),
      ],
    }),
    defineField({name: 'pressKitUrl', title: 'Press kit (PDF link)', type: 'url', fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO, description: 'Host the PDF on the site (sites/<site>/public), not in Sanity.'}),
    defineField({name: 'riderUrl', title: 'Technical rider (PDF link)', type: 'url', fieldset: 'artistConfig', hidden: !IS_MUSICIAN_STUDIO}),

    defineField({name: 'overviewLogo', title: 'Overview Logo', type: 'image', fieldset: 'oremConfig'}),
    defineField({name: 'oremModeDesktop', title: 'Mode (Global)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'oremConfig'}),
    defineField({name: 'oremColorDesktop', title: 'Color (Global)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.oremModeDesktop), fieldset: 'oremConfig'}),
    defineField({name: 'oremModeMobile', title: 'Mode (Mobile)', type: 'string', options: { list: modeOptions }, hidden: true, fieldset: 'oremConfig'}),
    defineField({name: 'oremColorMobile', title: 'Color (Mobile)', type: 'string', hidden: true, fieldset: 'oremConfig'}),
    ...createResponsiveFields('orem', 'Logo', 'oremConfig', 'logo'),

    ...createMasterButtonFields('globalButtonConfig'),
    defineField({name: 'companyInfoIcon', title: 'Company Info Icon (+ Button)', type: 'image', fieldset: 'globalButtonConfig'}),
    ...createUnifiedButtonFields('company', 'Company Toggle Icon (+)', 'globalButtonConfig'),
    defineField({name: 'uiModeDesktop', title: 'UI Icons Mode (Global)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'globalButtonConfig'}),
    defineField({name: 'uiColorDesktop', title: 'UI Color (Global)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.uiModeDesktop), fieldset: 'globalButtonConfig'}),
    defineField({name: 'uiModeMobile', title: 'UI Icons Mode (Mobile)', type: 'string', options: { list: modeOptions }, hidden: true, fieldset: 'globalButtonConfig'}),
    defineField({name: 'uiColorMobile', title: 'UI Color (Mobile)', type: 'string', hidden: true, fieldset: 'globalButtonConfig'}),
    ...createUnifiedButtonFields('ui', 'Overview/Close Icons', 'globalButtonConfig'),
    ...createUnifiedButtonFields('mediaBtn', 'Media Controls (Play & Sound)', 'globalButtonConfig', true),
    ...createCarouselArrowFields('globalButtonConfig'),

    ...withTranslations(defineField({ name: 'companyInfoText', title: 'Company Info Text', type: 'array', of: customBlockEditor, fieldset: 'companyConfig' })),
    defineField({name: 'companyOverlayColor', title: 'Overlay Background Color', type: 'string', fieldset: 'companyConfig'}),
    defineField({name: 'companyOverlayOpacity', title: 'Overlay Background Opacity', type: 'number', initialValue: 1, fieldset: 'companyConfig'}),
    defineField({name: 'companyOverlayMedia', title: 'Overlay Background Media', type: 'mediaItem', options: {collapsible: true, collapsed: true}, fieldset: 'companyConfig'}),
    defineField({name: 'companyTextColor', title: 'Company Text Base Color', type: 'string', initialValue: '#000000', fieldset: 'companyConfig'}),
    defineField({name: 'companyTextOpacity', title: 'Company Text Opacity', type: 'number', initialValue: 1, fieldset: 'companyConfig'}),
    defineField({name: 'companyTextModeDesktop', title: 'Company Text Effect Mode (Desktop)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'companyConfig'}),
    defineField({name: 'companyTextColorDesktop', title: 'Company Text Effect Color (Desktop)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.companyTextModeDesktop), fieldset: 'companyConfig'}),
    defineField({name: 'companyTextModeMobile', title: 'Company Text Effect Mode (Mobile)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'companyConfig'}),
    defineField({name: 'companyTextColorMobile', title: 'Company Text Effect Color (Mobile)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.companyTextModeMobile), fieldset: 'companyConfig'}),
    defineField({name: 'companyLogoModeDesktop', title: 'Company Logo Mode (Desktop)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'companyConfig'}),
    defineField({name: 'companyLogoColorDesktop', title: 'Company Logo Color (Desktop)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.companyLogoModeDesktop), fieldset: 'companyConfig'}),
    ...createCompanyTextPosFields('companyConfig'),

    defineField({ name: 'googleFontsUrl', title: 'Google Fonts Embed URL (DEPRECATED)', type: 'string', fieldset: 'fontConfig', hidden: true }),
    defineField({ name: 'adobeTypekitId', title: 'Adobe Typekit Project ID (DEPRECATED)', type: 'string', fieldset: 'fontConfig', hidden: true }),
    defineField({
      name: 'globalAudioSource',
      title: 'Global Audio Source',
      type: 'string',
      options: { list: [{ title: 'Sanity (Upload directly)', value: 'sanity' }, { title: 'External URL (StC Server / Direct Link)', value: 'external' }], layout: 'radio' },
      initialValue: 'sanity',
      fieldset: 'audioConfig'
    }),
    defineField({name: 'globalAudio', title: 'Global Background Audio (Sanity)', type: 'file', options: { accept: 'audio/*' }, fieldset: 'audioConfig', hidden: ({parent}) => parent?.globalAudioSource === 'external'}),
    defineField({name: 'globalAudioUrl', title: 'External Global Audio URL', type: 'url', description: 'Paste the direct link to the .mp3 or .wav file.', fieldset: 'audioConfig', hidden: ({parent}) => !parent?.globalAudioSource || parent?.globalAudioSource === 'sanity'}),
    defineField({name: 'globalAudioVolume', title: 'Global Audio Volume', type: 'number', initialValue: 0.5, fieldset: 'audioConfig'}),
    defineField({name: 'paddingMobilePortrait', title: 'Mobile Portrait Padding', type: 'string', initialValue: '4vw', fieldset: 'paddingConfig'}),
    defineField({name: 'paddingMobileLandscape', title: 'Mobile Landscape Padding', type: 'string', initialValue: '4vw', fieldset: 'paddingConfig'}),
    defineField({name: 'paddingTabletPortrait', title: 'Tablet Portrait Padding', type: 'string', initialValue: '4vw', fieldset: 'paddingConfig'}),

    ...createGlobalTypographyFields('globalH1', 'typeGlobalH1'),
    ...createGlobalTypographyFields('globalH2', 'typeGlobalH2'),
    ...createGlobalTypographyFields('globalH3', 'typeGlobalH3'),
    ...createGlobalTypographyFields('globalH4', 'typeGlobalH4'),
    ...createGlobalTypographyFields('globalH5', 'typeGlobalH5'),
    ...createGlobalTypographyFields('globalNormal', 'typeGlobalNormal'),
    ...createGlobalTypographyFields('globalQuote', 'typeGlobalQuote'),
    ...createGlobalTypographyFields('globalSmall', 'typeGlobalSmall'),
    defineField({name: 'captionFont', title: 'Caption Font Family', type: 'reference', to: [{type: 'fontResource'}], fieldset: 'captionConfig', description: 'Font for all media captions (e.g. "scroll down"). Empty = Inter Medium.'}),
    defineField({name: 'captionArrowThickness', title: 'Caption Arrow: Line Thickness', type: 'number', fieldset: 'captionConfig', initialValue: 3, description: 'Thickness of the animated arrow above captions. 2 = thin, 3 = medium, 4 = bold. Match it to the caption font weight.', validation: (Rule) => Rule.min(0.5).max(8)}),
    defineField({name: 'captionArrowHeight', title: 'Caption Arrow: Height', type: 'string', fieldset: 'captionConfig', initialValue: '1.2em', description: 'Relative to the caption size, e.g. 1.2em.'}),
    defineField({name: 'captionArrowGap', title: 'Caption Arrow: Gap to Text', type: 'string', fieldset: 'captionConfig', initialValue: '0.45em', description: 'Space between arrow and caption, e.g. 0.45em.'}),
    ...createCaptionFields('captionConfig'),
    defineField({name: 'thumbHoverBg', title: 'Hover Layer Color', type: 'string', description: 'e.g. "#36332f". Empty = no layer.', fieldset: 'thumbHoverConfig'}),
    defineField({name: 'thumbHoverOpacity', title: 'Hover Layer Opacity', type: 'number', description: '0 to 1, e.g. 0.65 = 65% covering.', fieldset: 'thumbHoverConfig', validation: (Rule: any) => Rule.min(0).max(1)}),
    defineField({name: 'thumbHoverTextColor', title: 'Hover Title Color', type: 'string', description: 'e.g. "#ffffff". Empty = the H5 color.', fieldset: 'thumbHoverConfig'}),

    ...createGlobalContainerFields('tContainer', 'containerConfigT'),
    ...createGlobalContainerFields('tNewContainer', 'containerConfigTNew'),
    ...createGlobalContainerFields('longContainer', 'containerConfigLong'),
    defineField({name: 'modularPerLineMobileLandscape', title: 'Mobile Landscape Lines – Images per Line (e.g. 3)', type: 'number', description: 'The last line holds what is left, centred. Empty = all images in one line.', validation: (Rule: any) => Rule.integer().min(1), fieldset: 'modularConfigP'}),
    defineField({name: 'modularRowHeightMobileLandscape', title: 'Mobile Landscape Lines – Image Height (e.g. 70%)', type: 'string', description: 'In % of the visible screen height, or a length (e.g. 250px). The images get narrower only if a line would not fit the width. Empty = 70%.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularRowGapMobileLandscape', title: 'Mobile Landscape Lines – Gap (e.g. 2vw)', type: 'string', description: 'Space between the images and between the lines. Empty = 2vw.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularRowRatioMobileLandscape', title: 'Mobile Landscape Lines – Proportion (e.g. 3/4)', type: 'string', description: 'Width / height of every image, e.g. 3/4 or 0.75. auto or empty = the typical proportion of the section\'s images.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularPaddingXMobileLandscape', title: 'Mobile Landscape Lines – Side Padding (e.g. 4vw)', type: 'string', description: 'Space left and right of the lines. Empty = Mobile Landscape Padding (Padding Settings).', fieldset: 'modularConfigP'}),
    defineField({name: 'modularPaddingYMobileLandscape', title: 'Mobile Landscape Lines – Top/Bottom Padding (e.g. 3vh)', type: 'string', description: 'Space above the first and below the last line. Lines that fit stay centred on one screen. Empty = none.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularPaddingXMobilePortrait', title: 'Mobile Portrait – Side Padding (e.g. 5vw)', type: 'string', description: 'Space left and right of the images. Empty = none.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularPaddingYMobilePortrait', title: 'Mobile Portrait – Vertical Padding (e.g. 3vh)', type: 'string', description: 'Space above the first and below the last image; also the space between the images when no Gap is set. Empty = none.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularGapMobilePortrait', title: 'Mobile Portrait – Gap (e.g. 2vw)', type: 'string', description: 'Space between the images, across and down. Empty = the Vertical Padding, else the Grid Gap of the section.', fieldset: 'modularConfigP'}),
    defineField({name: 'modularPerLineMobilePortrait', title: 'Mobile Portrait – Images per Line (e.g. 2)', type: 'number', description: '1 or empty = one image per line, stacked. 2 or more = lines of images in the same proportion and size.', validation: (Rule: any) => Rule.integer().min(1), fieldset: 'modularConfigP'}),
    defineField({name: 'modularRatioMobilePortrait', title: 'Mobile Portrait Lines – Proportion (e.g. 3/4)', type: 'string', description: 'For 2 or more images per line: width / height of every image, e.g. 3/4 or 0.75. auto or empty = the typical proportion of the section\'s images.', fieldset: 'modularConfigP'}),

    defineField({name: 'socialModeDesktop', title: 'Social Icons Mode (Desktop)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'socialConfig'}),
    defineField({name: 'socialColorDesktop', title: 'Social Color (Desktop)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.socialModeDesktop), fieldset: 'socialConfig'}),
    defineField({name: 'socialModeMobile', title: 'Social Icons Mode (Mobile)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'socialConfig'}),
    defineField({name: 'socialColorMobile', title: 'Social Color (Mobile)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.socialModeMobile), fieldset: 'socialConfig'}),
    ...createExpandedResponsiveFields('social', 'Social Icons', 'socialConfig'),
    ...createExpandedResponsiveFields('info', 'Info Columns', 'infoConfig'),

    defineField({name: 'filterModeDesktop', title: 'Filter Mode (Desktop)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'filterConfig'}),
    defineField({name: 'filterColorDesktop', title: 'Filter Color (Desktop)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.filterModeDesktop), fieldset: 'filterConfig'}),
    defineField({name: 'filterModeMobile', title: 'Filter Mode (Mobile)', type: 'string', options: { list: modeOptions }, initialValue: 'original', fieldset: 'filterConfig'}),
    defineField({name: 'filterColorMobile', title: 'Filter Color (Mobile)', type: 'string', hidden: ({parent}) => !['custom', 'glass', 'liquid'].includes(parent?.filterModeMobile), fieldset: 'filterConfig'}),
    ...createExpandedResponsiveFields('filter', 'Filter Buttons', 'filterConfig'),

    defineField({ name: 'filterDesktopNormalText', title: 'Desktop Normal Text', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopNormalBorder', title: 'Desktop Normal Border', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopNormalBg', title: 'Desktop Normal BG (Mix Color)', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopNormalOpacity', title: 'Desktop Normal BG Opacity', type: 'number', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopActiveText', title: 'Desktop Active Text', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopActiveTextOpacity', title: 'Desktop Active Text Opacity', type: 'number', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopActiveKnockout', title: 'Desktop Active Knockout (Transparent Text)', type: 'boolean', initialValue: false, fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopActiveBorder', title: 'Desktop Active Border', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopActiveBg', title: 'Desktop Active BG', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterDesktopActiveOpacity', title: 'Desktop Active BG Opacity', type: 'number', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileNormalText', title: 'Mobile Normal Text', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileNormalBorder', title: 'Mobile Normal Border', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileNormalBg', title: 'Mobile Normal BG (Mix Color)', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileNormalOpacity', title: 'Mobile Normal BG Opacity', type: 'number', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileActiveText', title: 'Mobile Active Text', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileActiveTextOpacity', title: 'Mobile Active Text Opacity', type: 'number', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileActiveKnockout', title: 'Mobile Active Knockout (Transparent Text)', type: 'boolean', initialValue: false, fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileActiveBorder', title: 'Mobile Active Border', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileActiveBg', title: 'Mobile Active BG', type: 'string', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    defineField({ name: 'filterMobileActiveOpacity', title: 'Mobile Active BG Opacity', type: 'number', fieldset: 'filterConfig', hidden: ({parent}) => !showGranular({parent}) }),
    
    ...createExpandedResponsiveFields('grid', 'Thumbnail Grid', 'filterPosConfig'),
    defineField({name: 'templateGapMobileLandscape', title: 'Template Media Gap (F, G, M) - Mobile Landscape', type: 'string', initialValue: '1.5rem', fieldset: 'filterPosConfig'}),

    defineField({
      name: 'cookieConsent',
      title: 'Cookie Consent Popup',
      type: 'object',
      fieldset: 'cookieConfig',
      options: {collapsible: true, collapsed: true},
      fields: cookieConsentFields(),
    }),

    defineField({
      name: 'navigationHint',
      title: 'Navigation Hint Popup',
      type: 'object',
      fieldset: 'navHintConfig',
      description: 'Shown once per browser on the first visit, after the cookie popup is answered. Uses the look of the Cookie Consent popup (background, effect, corners, shadow, button style).',
      options: {collapsible: true, collapsed: true},
      fields: navigationHintFields(),
    }),

    defineField({
      name: 'presentation',
      title: 'Presentation settings',
      type: 'object',
      fieldset: 'presentationConfig',
      description: 'Private client portfolios (workspace at /ws/, client link /s/). Only used on sites where the portfolio is switched on. Empty fields use the default shown.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'wordmark', title: 'Wordmark', type: 'string', description: 'On the code screen and top left in the presentation, e.g. NOUM®. Empty: the site name.'}),
        defineField({name: 'showWordmark', title: 'Show the wordmark top left in the presentation', type: 'boolean', initialValue: true, description: 'Off: no wordmark in the presentation (the code screen keeps it). Empty counts as on.'}),
        defineField({name: 'showCompanyButton', title: 'Show the company (+) button in the presentation', type: 'boolean', initialValue: false, description: 'The website\'s + button top left that opens the company text. Off or empty: hidden in presentations.'}),
        defineField({name: 'codePrompt', title: 'Code screen text', type: 'string', description: 'Default: Please enter your access code.'}),
        defineField({name: 'openButton', title: 'Code screen button', type: 'string', description: 'Default: Open'}),
        defineField({
          name: 'textStyle',
          title: 'Style of client texts',
          type: 'string',
          description: 'Texts written in the portfolio builder use this global text style (Global Typography). Default: H2. Paragraphs after the first use Normal.',
          options: {list: [{title: 'H1', value: 'h1'}, {title: 'H2', value: 'h2'}, {title: 'H3', value: 'h3'}, {title: 'H4', value: 'h4'}, {title: 'H5', value: 'h5'}, {title: 'Normal', value: 'normal'}], layout: 'radio', direction: 'horizontal'},
        }),
        defineField({name: 'textColor', title: 'Text colour', type: 'string', description: 'Hex, e.g. #000000. Empty: black or white, whichever reads better on the background.'}),
        defineField({name: 'autoplaySeconds', title: 'Play: seconds per section', type: 'number', description: 'Default: 6', validation: (Rule) => Rule.min(2).max(60)}),
        defineField({name: 'recipientLine', title: 'Client line', type: 'string', description: 'Shown bottom left in the presentation and above your own texts. Placeholder {name} (the name given when making the link). Default: For {name}. Write - to hide it.'}),
        defineField({name: 'closingTitle', title: 'Closing page title', type: 'string', description: 'Last page of every presentation, e.g. Thank you. Leave this and the closing text empty for no closing page.'}),
        defineField({name: 'closingText', title: 'Closing page text', type: 'text', rows: 4, description: 'Contact lines under the closing title, one per line (e.g. name, email, phone).'}),
        defineField({name: 'emailSubject', title: 'Email subject', type: 'string', description: 'Placeholders: {title} {name}. Default: {title}'}),
        defineField({
          name: 'emailBody',
          title: 'Email text',
          type: 'text',
          rows: 8,
          description: 'Placeholders: {name} {title} {link} {code} {expires}. The email opens in your own mail app; nothing is sent by the website.',
        }),
      ],
    }),

    defineField({name: 'overviewBackgroundColor', title: 'Overview Background Color', type: 'string', initialValue: '#f5f0e1', fieldset: 'thumbnailOverviewConfig'}),
    defineField({name: 'overviewBackgroundMedia', title: 'Overview Background Media', type: 'mediaItem', options: {collapsible: true, collapsed: true}, fieldset: 'thumbnailOverviewConfig'}),
  ],
})