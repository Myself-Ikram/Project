import { COLORS } from "../libs/Constant";

const PIXELS_PER_FOOT = 1

export const calculateDimensions = (points) => {
    if (!points || points.length < 2) return [];

    const dimensions = [];
    const TOLERANCE = 1; // Tolerance for considering a line horizontal or vertical (in pixels)

    for (let i = 0; i < points.length; i++) {
        const nextIndex = (i + 1) % points.length;
        const p1 = points[i];
        const p2 = points[nextIndex];

        let distance;
        let dimensionType;

        // Check if the line is primarily horizontal
        if (Math.abs(p1.y - p2.y) < TOLERANCE) {
            distance = Math.abs(p1.x - p2.x);
            dimensionType = 'Horizontal';
        }
        // Check if the line is primarily vertical
        else if (Math.abs(p1.x - p2.x) < TOLERANCE) {
            distance = Math.abs(p1.y - p2.y);
            dimensionType = 'Vertical';
        }
        // Otherwise, it's a diagonal line, calculate Euclidean distance
        else {
            distance = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
            dimensionType = 'Diagonal';
        }

        dimensions.push({
            from: i + 1,
            to: nextIndex + 1,
            lengthPixels: Number(distance.toFixed(2)), // Keep original pixel value for reference
            lengthFormatted: convertPixelsToFeetAndInches(distance), // Formatted string
            midpoint: {
                x: (p1.x + p2.x) / 2,
                y: (p1.y + p2.y) / 2,
            },
            type: dimensionType,
        });
    }
    return dimensions;
};

export const parseFeetInches = (str) => {
    const match = str.match(/(\d+)'(\d+)?"/);
    if (!match) return 0;
    const feet = parseInt(match[1], 10);
    const inches = parseInt(match[2] || '0', 10);
    return feet + inches / 12;
};

export const calculateCents = (data) => {
    const east = parseFeetInches(data.East);
    const west = parseFeetInches(data.West);
    const north = parseFeetInches(data.North);
    const south = parseFeetInches(data.South);
    console.log(east, west, north, south);

    const length = (east + west) / 2;
    const width = (north + south) / 2;

    const areaSqFeet = length * width;
    const cents = areaSqFeet / 435.6;

    // Truncate to 2 decimal places (no rounding)
    const truncated = Math.floor(cents * 100) / 100;

    return truncated.toFixed(2); // returns string with exactly 2 digits
};
export const convertPixelsToFeetAndInches = (pixels) => {
    if (isNaN(pixels) || pixels < 0) {
        return "N/A";
    }
    const totalFeet = pixels / PIXELS_PER_FOOT;
    const feet = Math.floor(totalFeet);
    const inches = Math.round((totalFeet - feet) * 12);
    return `${feet}'${inches}"`;
};

export const calculateDirectionInYards = (points) => {
    const dims = calculateDimensions(points);
    const directionMap = {
        South: null, // Was East
        North: null, // Was West
        West: null,  // Was North
        East: null,  // Was South
    };

    dims.forEach(dim => {
        const { from, to, lengthFormatted } = dim;
        const p1 = points[from - 1];
        const p2 = points[to - 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) directionMap.South = lengthFormatted; // Swapped from East
            else directionMap.North = lengthFormatted; // Swapped from West
        } else {
            if (dy > 0) directionMap.East = lengthFormatted; // Swapped from South
            else directionMap.West = lengthFormatted; // Swapped from North
        }
    });
    return directionMap
}

export const calculatePreviewDimensions = (points) => {
    const xs = points.map(p => p.x);
    const ys = points.map(p => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const plotWidth = maxX - minX;
    const plotHeight = maxY - minY;

    const previewContainerSize = 180; // Updated size
    const padding = 20;
    let scale = 1;
    if (plotWidth > 0 && plotHeight > 0) {
        scale = Math.min(
            (previewContainerSize - padding) / plotWidth,
            (previewContainerSize - padding) / plotHeight
        );
    } else if (plotWidth === 0 && plotHeight > 0) {
        scale = (previewContainerSize - padding) / plotHeight;
    } else if (plotHeight === 0 && plotWidth > 0) {
        scale = (previewContainerSize - padding) / plotWidth;
    }
    const viewBoxWidth = previewContainerSize / scale;
    const viewBoxHeight = previewContainerSize / scale;
    const viewBoxMinX = minX - ((viewBoxWidth - plotWidth) / 2);
    const viewBoxMinY = minY - ((viewBoxHeight - plotHeight) / 2);

    const centerX = points.reduce((sum, p) => sum + p.x, 0) / points.length;
    const centerY = points.reduce((sum, p) => sum + p.y, 0) / points.length;
    return { centerX, centerY, viewBoxMinX, viewBoxMinY, viewBoxWidth, viewBoxHeight, scale }

}

export const getPlotColor = (type, status) => {
    if (!type) return COLORS.plot.unsold; // fallback

    if (type === 'park') return COLORS.park;
    if (type === 'road') return COLORS.road;

    switch (status) {
        case 'unsold':
            return COLORS.plot.unsold;
        case 'sold':
            return COLORS.plot.sold;
        default:
            return COLORS.plot.agreement;
    }
};

export const getPlotDetails = (plot) => {
    if (!plot?.points || plot.points.length === 0) return null;

    const pointsString = plot.points.map((p) => `${p.x},${p.y}`).join(' ');
    const centerX = plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
    const centerY = plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;

    const xs = plot.points.map((p) => p.x);
    const ys = plot.points.map((p) => p.y);
    const width = Math.max(...xs) - Math.min(...xs);
    const height = Math.max(...ys) - Math.min(...ys);
    const rotate = height > width;

    let fillColor = COLORS.plot.unsold;

    if (plot?.type === 'park') {
        fillColor = COLORS.park;
    } else if (plot?.type === 'road') {
        fillColor = COLORS.road;
    } else if (plot?.type === 'shape') {
        fillColor = 'white';
    } else if (plot?.type === 'other') {
        fillColor = COLORS.other;
    } else {
        if (plot?.status === 'unsold') {
            fillColor = COLORS.plot.unsold;
        } else if (plot?.status === 'sold') {
            fillColor = COLORS.plot.sold;
        } else {
            fillColor = COLORS.plot.agreement;
        }
    }

    return {
        pointsString,
        centerX,
        centerY,
        xs,
        ys,
        width,
        height,
        rotate,
        fillColor,
    };
};

export const getPlotBaseLineDetails = (plot) => {
    if (!plot?.points || plot.points.length < 2) return null;

    let maxLength = 0;
    let baseEdge = { p1: plot.points[0], p2: plot.points[1] };

    for (let i = 0; i < plot.points.length; i++) {
        const p1 = plot.points[i];
        const p2 = plot.points[(i + 1) % plot.points.length]; // wrap around
        const length = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        if (length > maxLength) {
            maxLength = length;
            baseEdge = { p1, p2 };
        }
    }

    const angle = Math.atan2(
        baseEdge.p2.y - baseEdge.p1.y,
        baseEdge.p2.x - baseEdge.p1.x
    );

    const centerX = plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
    const centerY = plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;

    const offsetX = (maxLength / 2) * Math.cos(angle);
    const offsetY = (maxLength / 2) * Math.sin(angle);

    const lineStart = { x: centerX - offsetX, y: centerY - offsetY };
    const lineEnd = { x: centerX + offsetX, y: centerY + offsetY };

    return {
        baseEdge,
        maxLength,
        angle,
        centerX, centerY,
        lineStart,
        lineEnd,
    };
};


export const calcultateRoadTextAngle = (plot) => {
    let textAngle = 0;

    if (plot?.type === 'road' && plot.points.length >= 2) {
        // Find longest edge
        let maxLength = 0;
        let baseEdge = { p1: plot.points[0], p2: plot.points[1] };

        for (let i = 0; i < plot.points.length; i++) {
            const p1 = plot.points[i];
            const p2 = plot.points[(i + 1) % plot.points.length];
            const length = Math.hypot(p2.x - p1.x, p2.y - p1.y);
            if (length > maxLength) {
                maxLength = length;
                baseEdge = { p1, p2 };
            }
        }

        // Compute angle in degrees
        textAngle = (Math.atan2(baseEdge.p2.y - baseEdge.p1.y, baseEdge.p2.x - baseEdge.p1.x) * 180) / Math.PI;
    }

    return textAngle

}

export const calculateCoordinateForFlag = (plot) => {
    const centerX =
        plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
    const centerY =
        plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;
    const topLeftX = Math.min(...plot.points.map(p => p.x));
    const topLeftY = Math.min(...plot.points.map(p => p.y));

    return { centerX, centerY }
}