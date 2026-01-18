import React from 'react'
import FlagGif from "../../assets/flag.gif"
import { calculateCoordinateForFlag, calcultateRoadTextAngle, getPlotBaseLineDetails, getPlotDetails } from '../../utlis/layout';

function SvgPlot({ ventureHeight, ventureWidth, plots, selectedElement, selectedElementType, handleElementClick, focusedPointIndex }) {
    return (
        <div
            className="relative"
            style={{
                width: ventureWidth,
                height: ventureHeight,
            }}
        >
            <svg
                width={ventureWidth}
                height={ventureHeight}
                // viewBox={'0 0 500 500'}
                className="absolute top-0 left-0 "
            >
                {[...plots]
                    ?.sort((a, b) => {
                        // Shapes first (lowest in render order)
                        if (a.type === 'shape') return -1;
                        if (b.type === 'shape') return 1;
                        return 0;
                    })?.map((plot) => {
                        const {
                            pointsString,
                            centerX,
                            centerY,
                            rotate,
                            fillColor,
                        } = getPlotDetails(plot)
                        const {
                            lineStart,
                            lineEnd,
                        } = getPlotBaseLineDetails(plot)
                        const textAngle = calcultateRoadTextAngle(plot)

                        return (
                            <g
                                key={plot.id}
                                onClick={() => {
                                    if (plot.type === 'plot') {
                                        handleElementClick(plot)
                                    }
                                }}
                            >
                                {plot.status !== 'unsold' && plot.buyer?.name && (
                                    <title className=''>Buyer: {plot.buyer.name}</title>
                                )}
                                <polygon
                                    points={pointsString}
                                    fill={fillColor} // Use fillColor here
                                    stroke={plot?.type === 'road' ? fillColor : "#4a5568"}
                                    strokeWidth={plot?.type === 'road' ? 0 : 1.5}
                                    opacity="0.9"
                                    style={{ cursor: plot?.type === 'plot' ? 'pointer' : 'auto' }}


                                />

                                {plot.type === 'road' && plot.points.length >= 2 &&

                                    <line
                                        x1={lineStart.x}
                                        y1={lineStart.y}
                                        x2={lineEnd.x}
                                        y2={lineEnd.y}
                                        stroke="#ffffff"
                                        strokeWidth={2}
                                        strokeDasharray="5,5"
                                    />
                                }
                                <text
                                    x={plot?.type === "road" ? centerX - 5 : centerX}
                                    y={plot?.type === "road" ? centerY - 5 : centerY}
                                    fontSize={plot?.type === 'road' ? 8 : 12}
                                    fontWeight="bold"
                                    textAnchor="middle"
                                    alignmentBaseline="middle"
                                    fill={plot?.type === 'road' ? '#ffffff' : '#000000'}
                                    transform={
                                        plot?.type === 'road'
                                            ? `rotate(${textAngle} ${centerX} ${centerY})`
                                            : plot?.type === 'plot' || plot?.type === 'park'
                                                ? undefined
                                                : rotate
                                                    ? `rotate(-90 ${centerX} ${centerY})`
                                                    : undefined
                                    }
                                    style={{ cursor: plot?.type === 'plot' ? 'pointer' : 'auto' }}
                                >
                                    {plot?.label}
                                </text>

                            </g>

                        );
                    })}

                {/* flag */}
                {[...plots].map((plot, index) => {
                    if (!['sold', 'agreement', 'token'].includes(plot?.status)) return null;
                    const { centerX, centerY } = calculateCoordinateForFlag(plot)
                    return (
                        <image
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                                if (plot.type === 'plot') {
                                    handleElementClick(plot)
                                }
                            }}
                            key={`flag-${plot._id}`}
                            href={FlagGif}
                            x={centerX - 25}
                            y={centerY - 20}
                            width={35}
                            height={35}
                        />
                    );
                })}
                {selectedElement?.points &&
                    selectedElementType === 'plot' &&
                    selectedElement.points.map((p, idx) => (
                        <circle
                            key={`drag-edit-${idx}`}
                            cx={p.x}
                            cy={p.y}
                            r={6}
                            fill={idx === focusedPointIndex ? 'red' : 'blue'}
                            stroke="#000"
                            strokeWidth={1}
                            style={{ cursor: 'pointer' }}
                        />
                    ))}
            </svg>
        </div>)
}

export default SvgPlot