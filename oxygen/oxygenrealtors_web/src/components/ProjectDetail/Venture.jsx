import React, { useState, useEffect } from 'react';
import DirectionLogo from '../../assets/images/direction.png'
import LegendGroup from '../venture/LegendGroup';
import SvgPlot from '../venture/SvgPlot';
import PlotModal from '../venture/PlotModal';


function VentureArch({ ventureData }) {
    const [layoutData, setLayoutData] = useState({ plots: [] });
    const [showModal, setShowModal] = useState(false);
    const [selectedPlot, setSelectedPlot] = useState(null);

    useEffect(() => {
        setLayoutData({ ...ventureData, plots: ventureData?.plot, plot: undefined });
    }, [ventureData]);

    const { plots } = layoutData;
    const [focusedPointIndex, setFocusedPointIndex] = useState(null);
    const [selectedElement, setSelectedElement] = useState(null);
    const [selectedElementType, setSelectedElementType] = useState(null);

    const handleElementClick = (plot) => {
        setSelectedElement(plot);
        setSelectedElementType('plot');
        setSelectedPlot(plot);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedPlot(null);
    };


    return (
        <div className='' >
            {/* Heading */}
            <h2 className="text-3xl font-extrabold mb-8 text-center mt-8" style={{ fontFamily: "cursive", letterSpacing: 2 }}>Layout</h2>
            <div style={{ backgroundColor: '#F8EFBA' }} className='pt-5'>
                {/* Legend */}
                <LegendGroup />
                <div className='w-full overflow-auto'>
                    {/* Logo */}
                    <div className="flex justify-end items-center  md:me-12">
                        <img src={DirectionLogo} style={{ height: 100, width: 100, }} />
                    </div>
                    <div className="flex justify-center items-center" >
                        {/* Main SVG Plot */}
                        <SvgPlot plots={plots} ventureHeight={layoutData?.venture_id?.height} ventureWidth={layoutData?.venture_id?.width} selectedElement={selectedElement} selectedElementType={selectedElementType} handleElementClick={handleElementClick} focusedPointIndex={focusedPointIndex} />

                        {/* DaisyUI Modal */}
                        {showModal && selectedPlot && (
                            <PlotModal selectedPlot={selectedPlot} closeModal={closeModal} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default VentureArch;