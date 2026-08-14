/**
 * Visualizations module for the ML learning platform.
 * Generates inline SVG visualizations for specific ML topic slides.
 */

const createSVG = (content, viewBox = "0 0 400 250") => `
<svg viewBox="${viewBox}" class="slide-viz" style="width: 100%; height: auto; display: block; margin: 1rem auto;">
  <style>
    .axis { stroke: var(--ink-faint); stroke-width: 1.5; }
    .grid { stroke: var(--ink-faint); stroke-width: 0.5; stroke-dasharray: 4; }
    .label { fill: var(--ink); font-family: system-ui, sans-serif; font-size: 12px; }
    .label-soft { fill: var(--ink-soft); font-family: system-ui, sans-serif; font-size: 11px; }
    .title { fill: var(--ink); font-family: system-ui, sans-serif; font-size: 14px; font-weight: bold; }
    
    .pt-w1 { fill: var(--week1); }
    .pt-w2 { fill: var(--week2); }
    .pt-w3 { fill: var(--week3); }
    
    .line-w1 { stroke: var(--week1); stroke-width: 2.5; fill: none; }
    .line-w2 { stroke: var(--week2); stroke-width: 2.5; fill: none; }
    .line-w3 { stroke: var(--week3); stroke-width: 2.5; fill: none; }
    
    .line-w1-thin { stroke: var(--week1); stroke-width: 1.5; fill: none; }
    .line-w2-thin { stroke: var(--week2); stroke-width: 1.5; fill: none; }
    
    .line-danger { stroke: var(--danger); stroke-width: 2; fill: none; }
    .line-danger-dash { stroke: var(--danger); stroke-width: 1.5; fill: none; stroke-dasharray: 4; }
    
    .line-success { stroke: var(--rate-solid); stroke-width: 2.5; fill: none; }
    
    .bg-alt { fill: var(--surface-alt); }
  </style>
  ${content}
</svg>
`;

/**
 * Returns an SVG string for the visualization corresponding to the given week and slide number.
 * Returns null if no visualization is defined for that slide.
 * 
 * @param {number} week - The week number.
 * @param {number} slideNumber - The slide number within the week.
 * @returns {string|null} - The inline SVG string or null.
 */
export function getVisualization(week, slideNumber) {
    if (week === 1) {
        switch (slideNumber) {
            case 3: // The linear model
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    <text x="210" y="240" class="label" text-anchor="middle">Input (x)</text>
                    <text x="20" y="115" class="label" transform="rotate(-90 20 115)" text-anchor="middle">Output (y)</text>
                    
                    <!-- Data Points -->
                    <circle cx="80" cy="170" r="4" class="pt-w1" />
                    <circle cx="110" cy="140" r="4" class="pt-w1" />
                    <circle cx="130" cy="160" r="4" class="pt-w1" />
                    <circle cx="160" cy="120" r="4" class="pt-w1" />
                    <circle cx="190" cy="135" r="4" class="pt-w1" />
                    <circle cx="220" cy="100" r="4" class="pt-w1" />
                    <circle cx="250" cy="115" r="4" class="pt-w1" />
                    <circle cx="280" cy="80" r="4" class="pt-w1" />
                    <circle cx="310" cy="95" r="4" class="pt-w1" />
                    <circle cx="340" cy="60" r="4" class="pt-w1" />
                    
                    <!-- Regression Line -->
                    <line x1="50" y1="180" x2="360" y2="40" class="line-danger" />
                `);
                
            case 4: // Squared error loss
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <!-- Residual lines -->
                    <line x1="90" y1="120" x2="90" y2="161" class="line-danger-dash" />
                    <line x1="150" y1="150" x2="150" y2="134" class="line-danger-dash" />
                    <line x1="210" y1="80" x2="210" y2="107" class="line-danger-dash" />
                    <line x1="280" y1="100" x2="280" y2="76" class="line-danger-dash" />
                    <line x1="330" y1="40" x2="330" y2="53" class="line-danger-dash" />
                    
                    <!-- Regression Line (y = -0.45x + 201.5 approx for visual) -->
                    <line x1="50" y1="179" x2="350" y2="44" class="line-w1" />
                    
                    <!-- Data Points -->
                    <circle cx="90" cy="120" r="4" class="pt-w1" />
                    <circle cx="150" cy="150" r="4" class="pt-w1" />
                    <circle cx="210" cy="80" r="4" class="pt-w1" />
                    <circle cx="280" cy="100" r="4" class="pt-w1" />
                    <circle cx="330" cy="40" r="4" class="pt-w1" />
                    
                    <text x="100" y="145" class="label-soft">Error (residual)</text>
                `);

            case 5: // Outlier sensitivity
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <!-- Normal Data Points -->
                    <circle cx="80" cy="170" r="4" class="pt-w1" />
                    <circle cx="110" cy="155" r="4" class="pt-w1" />
                    <circle cx="140" cy="140" r="4" class="pt-w1" />
                    <circle cx="170" cy="125" r="4" class="pt-w1" />
                    <circle cx="200" cy="110" r="4" class="pt-w1" />
                    
                    <!-- Outlier -->
                    <circle cx="340" cy="190" r="5" style="fill: var(--danger);" />
                    <text x="340" y="180" class="label-soft" text-anchor="middle" style="fill: var(--danger);">Outlier</text>
                    
                    <!-- Regression Lines -->
                    <line x1="50" y1="185" x2="230" y2="95" class="line-success" style="stroke-dasharray: 4;" />
                    <text x="240" y="95" class="label-soft" style="fill: var(--rate-solid);">Without outlier</text>
                    
                    <line x1="50" y1="170" x2="360" y2="150" class="line-danger" />
                    <text x="360" y="145" class="label-soft" text-anchor="end" style="fill: var(--danger);">With outlier</text>
                `);

            case 8: // The logistic function
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="210" y1="20" x2="210" y2="210" class="axis" />
                    
                    <!-- Threshold Line -->
                    <line x1="40" y1="115" x2="380" y2="115" class="grid" />
                    <text x="35" y="118" class="label-soft" text-anchor="end">0.5</text>
                    <text x="35" y="25" class="label-soft" text-anchor="end">1.0</text>
                    <text x="35" y="210" class="label-soft" text-anchor="end">0.0</text>
                    <line x1="40" y1="20" x2="380" y2="20" class="grid" />
                    
                    <!-- Sigmoid Curve -->
                    <path d="M 40 205 C 150 205, 180 115, 210 115 C 240 115, 270 25, 380 25" class="line-w1" />
                    
                    <text x="290" y="60" class="title" style="fill: var(--week1);">σ(z)</text>
                    <text x="375" y="230" class="label-soft" text-anchor="end">z</text>
                `);

            case 10: // Cross-entropy loss
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <!-- y=1 curve (-log(p)) -->
                    <path d="M 45 20 Q 80 190 370 205" class="line-w1" />
                    <text x="100" y="185" class="label" style="fill: var(--week1);">y = 1</text>
                    
                    <!-- y=0 curve (-log(1-p)) -->
                    <path d="M 45 205 Q 330 190 370 20" class="line-danger" />
                    <text x="310" y="185" class="label" style="fill: var(--danger);">y = 0</text>
                    
                    <text x="210" y="240" class="label" text-anchor="middle">Predicted Probability (p)</text>
                    <text x="20" y="115" class="label" transform="rotate(-90 20 115)" text-anchor="middle">Loss</text>
                    
                    <text x="40" y="225" class="label-soft" text-anchor="middle">0</text>
                    <text x="370" y="225" class="label-soft" text-anchor="middle">1</text>
                `);
        }
    } else if (week === 2) {
        switch (slideNumber) {
            case 3: // The update rule
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <!-- Loss Parabola -->
                    <path d="M 80 40 Q 210 280 340 40" class="line-w2" />
                    
                    <!-- Gradient Step -->
                    <circle cx="120" cy="115" r="5" class="pt-w2" />
                    <!-- Tangent line -->
                    <line x1="90" y1="75" x2="160" y2="168" class="grid" style="stroke: var(--ink);" />
                    <!-- Arrow -->
                    <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                            <polygon points="0 0, 10 3.5, 0 7" fill="var(--danger)" />
                        </marker>
                    </defs>
                    <line x1="125" y1="120" x2="160" y2="150" class="line-danger" marker-end="url(#arrowhead)" />
                    
                    <text x="175" y="165" class="label" style="fill: var(--danger);">Step</text>
                    <text x="210" y="240" class="label" text-anchor="middle">Parameter (w)</text>
                    <text x="20" y="115" class="label" transform="rotate(-90 20 115)" text-anchor="middle">Loss (J)</text>
                `);

            case 4: // Choosing the learning rate
                return createSVG(`
                    <!-- Panel 1: Too small -->
                    <g transform="translate(0, 0)">
                        <text x="66" y="20" class="label" text-anchor="middle">Too small</text>
                        <path d="M 20 60 Q 66 180 113 60" class="grid" />
                        <!-- Tiny steps -->
                        <circle cx="30" cy="98" r="3" class="pt-w2" />
                        <line x1="30" y1="98" x2="35" y2="114" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="35" cy="114" r="3" class="pt-w2" />
                        <line x1="35" y1="114" x2="40" y2="128" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="40" cy="128" r="3" class="pt-w2" />
                    </g>
                    
                    <!-- Panel 2: Just right -->
                    <g transform="translate(133, 0)">
                        <text x="66" y="20" class="label" text-anchor="middle">Just right</text>
                        <path d="M 20 60 Q 66 180 113 60" class="grid" />
                        <!-- Good steps -->
                        <circle cx="25" cy="80" r="3" class="pt-w2" />
                        <line x1="25" y1="80" x2="50" y2="150" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="50" cy="150" r="3" class="pt-w2" />
                        <line x1="50" y1="150" x2="63" y2="165" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="63" cy="165" r="3" class="pt-w2" />
                    </g>
                    
                    <!-- Panel 3: Too large -->
                    <g transform="translate(266, 0)">
                        <text x="66" y="20" class="label" text-anchor="middle">Too large</text>
                        <path d="M 20 60 Q 66 180 113 60" class="grid" />
                        <!-- Diverging steps -->
                        <circle cx="40" cy="128" r="3" class="pt-w2" />
                        <line x1="40" y1="128" x2="98" y2="108" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="98" cy="108" r="3" class="pt-w2" />
                        <line x1="98" y1="108" x2="25" y2="80" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="25" cy="80" r="3" class="pt-w2" />
                        <line x1="25" y1="80" x2="110" y2="50" stroke="var(--danger)" stroke-width="1.5" />
                        <circle cx="110" cy="50" r="3" class="pt-w2" />
                    </g>
                `);

            case 9: // Vanishing gradient
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <text x="210" y="240" class="label" text-anchor="middle">Layer (Input to Output)</text>
                    <text x="20" y="115" class="label" transform="rotate(-90 20 115)" text-anchor="middle">Gradient Magnitude</text>
                    
                    <!-- Bars -->
                    <rect x="70" y="200" width="30" height="10" fill="var(--week2)" />
                    <rect x="130" y="180" width="30" height="30" fill="var(--week2)" />
                    <rect x="190" y="130" width="30" height="80" fill="var(--week2)" />
                    <rect x="250" y="70" width="30" height="140" fill="var(--week2)" />
                    <rect x="310" y="30" width="30" height="180" fill="var(--week2)" />
                    
                    <!-- Labels -->
                    <text x="85" y="225" class="label-soft" text-anchor="middle">L1</text>
                    <text x="145" y="225" class="label-soft" text-anchor="middle">L2</text>
                    <text x="205" y="225" class="label-soft" text-anchor="middle">L3</text>
                    <text x="265" y="225" class="label-soft" text-anchor="middle">L4</text>
                    <text x="325" y="225" class="label-soft" text-anchor="middle">L5</text>
                `);

            case 11: // ReLU
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="180" x2="380" y2="180" class="axis" />
                    <line x1="210" y1="20" x2="210" y2="210" class="axis" />
                    
                    <text x="375" y="200" class="label-soft" text-anchor="end">x</text>
                    <text x="195" y="30" class="label-soft" text-anchor="end">y</text>
                    
                    <!-- ReLU Line -->
                    <path d="M 40 180 L 210 180 L 350 40" class="line-w2" />
                    
                    <text x="250" y="100" class="title" style="fill: var(--week2);">y = max(0, x)</text>
                `);

            case 12: // Momentum
                return createSVG(`
                    <!-- Contour ellipses -->
                    <ellipse cx="200" cy="125" rx="160" ry="80" class="line-w2-thin" style="stroke: var(--ink-faint);" />
                    <ellipse cx="200" cy="125" rx="110" ry="55" class="line-w2-thin" style="stroke: var(--ink-faint);" />
                    <ellipse cx="200" cy="125" rx="60" ry="30" class="line-w2-thin" style="stroke: var(--ink-faint);" />
                    <circle cx="200" cy="125" r="4" style="fill: var(--ink);" />
                    
                    <!-- Path 1: No momentum (zigzag) -->
                    <polyline points="40,125 100,50 120,160 160,80 180,140 195,110 200,125" style="stroke: var(--danger); stroke-width: 2; fill: none;" />
                    <text x="80" y="40" class="label-soft" style="fill: var(--danger);">No momentum</text>
                    
                    <!-- Path 2: Momentum (smooth) -->
                    <path d="M 40 125 Q 120 180 200 125" class="line-w2" />
                    <text x="120" y="195" class="label-soft" style="fill: var(--week2);">With momentum</text>
                `);
        }
    } else if (week === 3) {
        switch (slideNumber) {
            case 3: // Overfitting
                return createSVG(`
                    <!-- Panel 1: Underfitting -->
                    <g transform="translate(0, 0)">
                        <text x="66" y="20" class="label" text-anchor="middle">Underfitting</text>
                        <!-- Axes -->
                        <line x1="10" y1="210" x2="120" y2="210" class="axis" />
                        <line x1="10" y1="40" x2="10" y2="210" class="axis" />
                        <!-- Data Points (Parabola-like) -->
                        <circle cx="20" cy="80" r="3" class="pt-w3" />
                        <circle cx="40" cy="130" r="3" class="pt-w3" />
                        <circle cx="65" cy="160" r="3" class="pt-w3" />
                        <circle cx="90" cy="120" r="3" class="pt-w3" />
                        <circle cx="110" cy="60" r="3" class="pt-w3" />
                        <!-- Line -->
                        <line x1="10" y1="120" x2="120" y2="100" class="line-danger" />
                    </g>

                    <!-- Panel 2: Good fit -->
                    <g transform="translate(133, 0)">
                        <text x="66" y="20" class="label" text-anchor="middle">Good Fit</text>
                        <!-- Axes -->
                        <line x1="10" y1="210" x2="120" y2="210" class="axis" />
                        <line x1="10" y1="40" x2="10" y2="210" class="axis" />
                        <!-- Data Points -->
                        <circle cx="20" cy="80" r="3" class="pt-w3" />
                        <circle cx="40" cy="130" r="3" class="pt-w3" />
                        <circle cx="65" cy="160" r="3" class="pt-w3" />
                        <circle cx="90" cy="120" r="3" class="pt-w3" />
                        <circle cx="110" cy="60" r="3" class="pt-w3" />
                        <!-- Curve -->
                        <path d="M 15 65 Q 65 210 115 45" class="line-success" />
                    </g>

                    <!-- Panel 3: Overfitting -->
                    <g transform="translate(266, 0)">
                        <text x="66" y="20" class="label" text-anchor="middle">Overfitting</text>
                        <!-- Axes -->
                        <line x1="10" y1="210" x2="120" y2="210" class="axis" />
                        <line x1="10" y1="40" x2="10" y2="210" class="axis" />
                        <!-- Data Points -->
                        <circle cx="20" cy="80" r="3" class="pt-w3" />
                        <circle cx="40" cy="130" r="3" class="pt-w3" />
                        <circle cx="65" cy="160" r="3" class="pt-w3" />
                        <circle cx="90" cy="120" r="3" class="pt-w3" />
                        <circle cx="110" cy="60" r="3" class="pt-w3" />
                        <!-- Wiggly Curve -->
                        <path d="M 15 120 Q 20 80 30 110 T 40 130 T 55 160 T 75 140 T 90 120 T 100 80 T 110 60 T 115 40" class="line-danger" />
                    </g>
                `);

            case 4: // Training curve
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <text x="210" y="240" class="label" text-anchor="middle">Epochs</text>
                    <text x="20" y="115" class="label" transform="rotate(-90 20 115)" text-anchor="middle">Loss</text>
                    
                    <!-- Training Loss -->
                    <path d="M 50 40 Q 150 180 370 195" class="line-w3" />
                    <text x="340" y="210" class="label-soft" style="fill: var(--week3);">Train</text>
                    
                    <!-- Validation Loss -->
                    <path d="M 50 50 Q 150 170 200 160 Q 250 150 370 80" class="line-danger" />
                    <text x="340" y="70" class="label-soft" style="fill: var(--danger);">Validation</text>
                    
                    <!-- Sweet spot -->
                    <circle cx="195" cy="158" r="5" fill="var(--rate-solid)" />
                    <text x="195" y="145" class="label-soft" text-anchor="middle" style="fill: var(--rate-solid);">Sweet Spot</text>
                `);

            case 5: // Bias-variance
                return createSVG(`
                    <!-- 2x2 Grid -->
                    <line x1="200" y1="10" x2="200" y2="230" class="grid" />
                    <line x1="10" y1="120" x2="390" y2="120" class="grid" />
                    
                    <text x="100" y="15" class="label-soft" text-anchor="middle">Low Variance</text>
                    <text x="300" y="15" class="label-soft" text-anchor="middle">High Variance</text>
                    <text x="10" y="70" class="label-soft" transform="rotate(-90 10 70)" text-anchor="middle">Low Bias</text>
                    <text x="10" y="180" class="label-soft" transform="rotate(-90 10 180)" text-anchor="middle">High Bias</text>
                    
                    <!-- Q1: Low Bias, Low Variance -->
                    <g transform="translate(100, 70)">
                        <circle cx="0" cy="0" r="30" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="0" cy="0" r="15" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="0" cy="0" r="3" class="pt-w3" />
                        <circle cx="-5" cy="4" r="3" class="pt-w3" />
                        <circle cx="6" cy="-2" r="3" class="pt-w3" />
                        <circle cx="-2" cy="-6" r="3" class="pt-w3" />
                    </g>
                    
                    <!-- Q2: Low Bias, High Variance -->
                    <g transform="translate(300, 70)">
                        <circle cx="0" cy="0" r="30" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="0" cy="0" r="15" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="15" cy="18" r="3" class="pt-w3" />
                        <circle cx="-20" cy="10" r="3" class="pt-w3" />
                        <circle cx="22" cy="-15" r="3" class="pt-w3" />
                        <circle cx="-5" cy="-25" r="3" class="pt-w3" />
                    </g>
                    
                    <!-- Q3: High Bias, Low Variance -->
                    <g transform="translate(100, 180)">
                        <circle cx="0" cy="0" r="30" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="0" cy="0" r="15" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="20" cy="15" r="3" class="pt-w3" />
                        <circle cx="16" cy="20" r="3" class="pt-w3" />
                        <circle cx="24" cy="12" r="3" class="pt-w3" />
                        <circle cx="18" cy="10" r="3" class="pt-w3" />
                    </g>
                    
                    <!-- Q4: High Bias, High Variance -->
                    <g transform="translate(300, 180)">
                        <circle cx="0" cy="0" r="30" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="0" cy="0" r="15" class="line-w3-thin" style="stroke: var(--ink-faint);" />
                        <circle cx="15" cy="25" r="3" class="pt-w3" />
                        <circle cx="30" cy="5" r="3" class="pt-w3" />
                        <circle cx="20" cy="-10" r="3" class="pt-w3" />
                        <circle cx="-5" cy="22" r="3" class="pt-w3" />
                    </g>
                `);

            case 7: // L1 regularization
                return createSVG(`
                    <!-- Axes -->
                    <line x1="200" y1="20" x2="200" y2="230" class="axis" />
                    <line x1="40" y1="125" x2="360" y2="125" class="axis" />
                    <text x="365" y="120" class="label-soft" text-anchor="end">w1</text>
                    <text x="190" y="30" class="label-soft" text-anchor="end">w2</text>
                    
                    <!-- L1 Diamond -->
                    <polygon points="200,65 260,125 200,185 140,125" style="fill: var(--week3); opacity: 0.2; stroke: var(--week3); stroke-width: 2;" />
                    
                    <!-- Loss Contours -->
                    <ellipse cx="320" cy="50" rx="30" ry="15" class="line-w3-thin" style="stroke: var(--ink-faint); transform-origin: 320px 50px; transform: rotate(30deg);" />
                    <ellipse cx="320" cy="50" rx="60" ry="30" class="line-w3-thin" style="stroke: var(--ink-faint); transform-origin: 320px 50px; transform: rotate(30deg);" />
                    <ellipse cx="320" cy="50" rx="90" ry="45" class="line-w3-thin" style="stroke: var(--danger); transform-origin: 320px 50px; transform: rotate(30deg);" />
                    <circle cx="320" cy="50" r="3" class="pt-w3" />
                    
                    <!-- Intersection -->
                    <circle cx="260" cy="125" r="5" fill="var(--danger)" />
                    <text x="260" y="145" class="label-soft" text-anchor="middle" style="fill: var(--danger);">Intersection at corner (w2=0)</text>
                `);

            case 10: // Early stopping
                return createSVG(`
                    <!-- Axes -->
                    <line x1="40" y1="210" x2="380" y2="210" class="axis" />
                    <line x1="40" y1="20" x2="40" y2="210" class="axis" />
                    
                    <text x="210" y="240" class="label" text-anchor="middle">Epochs</text>
                    <text x="20" y="115" class="label" transform="rotate(-90 20 115)" text-anchor="middle">Loss</text>
                    
                    <!-- Training Loss -->
                    <path d="M 50 40 Q 150 180 370 195" class="line-w3" />
                    <text x="340" y="210" class="label-soft" style="fill: var(--week3);">Train</text>
                    
                    <!-- Validation Loss -->
                    <path d="M 50 50 Q 150 170 200 160 Q 250 150 370 80" class="line-danger" />
                    <text x="340" y="70" class="label-soft" style="fill: var(--danger);">Validation</text>
                    
                    <!-- Early stopping vertical line -->
                    <line x1="195" y1="20" x2="195" y2="210" class="line-danger-dash" />
                    <rect x="160" y="30" width="70" height="20" rx="4" class="bg-alt" style="stroke: var(--ink-faint); stroke-width: 1;" />
                    <text x="195" y="44" class="label" text-anchor="middle">Stop here</text>
                    
                    <circle cx="195" cy="158" r="5" fill="var(--rate-solid)" />
                `);
        }
    }
    
    return null;
}
