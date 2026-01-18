import { calculateDimensions, calculateCents, calculateDirectionInYards, calculatePreviewDimensions, getPlotColor } from '../../utlis/layout';

function PlotModal({ selectedPlot, closeModal }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto">
            {/* Added overlay for background blur/darken */}
            <div className="fixed inset-0 bg-black opacity-50"></div>
            {/* Adjusted max-w-2xl and removed mx-auto for better centering with flex */}
            <div className="relative w-11/12 sm:max-w-xl md:max-w-2xl lg:max-w-3xl my-6 mx-auto">
                <div className="relative bg-white rounded-lg shadow-lg">
                    {/* Header */}
                    <div className="flex items-start justify-between p-4 border-b border-gray-200 rounded-t"> {/* Reduced padding */}
                        <h3 className="text-xl font-semibold"> {/* Slightly smaller font size */}
                            Plot Details: {selectedPlot.label}
                        </h3>
                        <button
                            className="p-1 ml-auto bg-transparent text-gray-400 text-2xl leading-none font-semibold outline-none" // Slightly smaller close icon
                            onClick={closeModal}
                        >
                            ×
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-4"> {/* Reduced padding */}
                        {/* Kept md:grid-cols-2 for layout flexibility with preview */}
                        <div className="grid grid-cols-1 md:grid-cols-1 gap-6"> {/* Reduced gap */}
                            {/* Plot Information Section */}
                            <div className="space-y-3"> {/* Slightly reduced space-y */}
                                {/* Dimensions */}
                                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                                    <h3 className="text-base font-semibold mb-2 text-gray-700">
                                        Dimensions
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        {(() => {

                                            const directionMap = calculateDirectionInYards(selectedPlot?.points)
                                            return (
                                                <>
                                                    <div className="flex justify-between">
                                                        <span className="font-medium">East:</span>
                                                        <span>{directionMap.East || 'N/A'}</span>
                                                        <span className="font-medium">West:</span>
                                                        <span>{directionMap.West || 'N/A'}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="font-medium">North:</span>
                                                        <span>{directionMap.North || 'N/A'}</span>
                                                        <span className="font-medium">South:</span>
                                                        <span>{directionMap.South || 'N/A'}</span>

                                                    </div>
                                                    <h3 className="text-center text-base mt-3 font-semibold mb-3 text-gray-700">Plot Preview</h3> {/* Smaller font and margin */}
                                                    <div className=" flex flex-col items-center justify-center"> {/* Reduced padding */}

                                                        {selectedPlot.points && selectedPlot.points.length > 1 ? (
                                                            <div className="relative border border-gray-300"
                                                                style={{
                                                                    width: '220px', // Slightly smaller fixed size for preview area
                                                                    height: '180px',
                                                                    display: 'flex',
                                                                    justifyContent: 'center',
                                                                    alignItems: 'center',
                                                                    overflow: 'hidden'
                                                                }}>
                                                                {(() => {
                                                                    const { centerX, centerY, viewBoxMinX, viewBoxMinY, viewBoxWidth, viewBoxHeight, scale } = calculatePreviewDimensions(selectedPlot.points)
                                                                    const dimensionsForPreview = calculateDimensions(selectedPlot.points);
                                                                    return (
                                                                        <svg
                                                                            width="100%"
                                                                            height="100%"
                                                                            viewBox={`${viewBoxMinX} ${viewBoxMinY} ${viewBoxWidth} ${viewBoxHeight}`}
                                                                            style={{ maxWidth: '100%', maxHeight: '100%' }}
                                                                        >
                                                                            <polygon
                                                                                points={selectedPlot.points.map(p => `${p.x},${p.y}`).join(' ')}
                                                                                fill={getPlotColor(selectedPlot?.type, selectedPlot?.status)}
                                                                                stroke="#4a5568"
                                                                                strokeWidth={1.5 / scale}
                                                                                opacity="0.9"
                                                                            />
                                                                            {scale > 0.1 && (
                                                                                <>
                                                                                    <text
                                                                                        x={centerX}
                                                                                        y={centerY}
                                                                                        fontSize={14 / scale} // Smaller font size for label
                                                                                        fontWeight="bold"
                                                                                        textAnchor="middle"
                                                                                        alignmentBaseline="middle"
                                                                                        fill="#2d3748"
                                                                                    >
                                                                                        {calculateCents(directionMap)} cents
                                                                                    </text>
                                                                                    <circle
                                                                                        cx={centerX}
                                                                                        cy={centerY - 7}
                                                                                        r={12 / scale} // background size
                                                                                        fill="white" // background color
                                                                                        stroke="#2d3748" // border color
                                                                                        strokeWidth={1.2 / scale}
                                                                                    />
                                                                                    <text
                                                                                        x={centerX}
                                                                                        y={centerY - 7}
                                                                                        fontSize={14 / scale}
                                                                                        fontWeight="bold"
                                                                                        textAnchor="middle"
                                                                                        alignmentBaseline="middle"
                                                                                        fill="#2d3748"
                                                                                    >
                                                                                        {selectedPlot?.label}
                                                                                    </text>

                                                                                </>
                                                                            )}

                                                                            {dimensionsForPreview.map((dim, idx) => (
                                                                                <text
                                                                                    key={`dim-preview-${idx}`}
                                                                                    x={dim.midpoint.x}
                                                                                    y={dim.midpoint.y}
                                                                                    fontSize={14 / scale} // Even smaller font size for dimensions
                                                                                    fill="#333"
                                                                                    textAnchor="middle"
                                                                                    alignmentBaseline="middle"
                                                                                    fontWeight="normal"
                                                                                    dy={dim.type === 'Vertical' ? '0.3em' : undefined}
                                                                                    dx={dim.type === 'Horizontal' ? '0.5em' : undefined}
                                                                                >
                                                                                    {dim.lengthFormatted}
                                                                                </text>
                                                                            ))}
                                                                        </svg>
                                                                    );
                                                                })()}
                                                            </div>
                                                        ) : (
                                                            <p className="text-gray-500 text-sm">No valid plot points to display preview.</p>
                                                        )}
                                                        {selectedPlot?.buyer?.name && <div className='text-center mt-5'>
                                                            <p className='text-xs'>Buyer: </p>
                                                            <p className='font-bold'>{selectedPlot?.buyer?.name}</p>
                                                        </div>}

                                                    </div>                                                                </>
                                            );
                                        })()}
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>)
}

export default PlotModal