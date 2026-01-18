import React, { useEffect, useState } from 'react';
import DirectionImg from '../assets/direction.png'
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa'; // FontAwesome back arrow
import { axiosRequest } from '../utlis/axiosconfig';
import { COLORS } from '../components/constants/constant';

const LayoutPlanner = () => {
    const navigate = useNavigate()

    const { ventureId } = useParams(); // ✅ This gets the ventureId from URL
    const [layoutData, setLayoutData] = useState({ plots: [] });
    const [isLoading, setLoading] = useState(true)
    // const d = layoutData?.plots?.map(i => ({ ...i, points: i?.points?.map(c => ({ ...c, x: c?.x - 150 })) }))
    // console.log({ plots: d })
    // Fetch
    const fetchVentureDesign = async () => {
        setLoading(true);
        try {
            const res = await axiosRequest({ url: '/admin/venture/design/list/' + ventureId });
            if (res.data) {
                setLayoutData({ ...res.data, plots: res.data?.plot, plot: undefined })
            }
            // setLayoutData()
            // setVentures(res || []);
            // setVentures(sampleVentures); // For testing
        } catch (err) {
            toast.error(`Failed to fetch ventures: ${err.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchVentureDesign();
    }, []);
    const { plots } = layoutData;
    const [focusedPointIndex, setFocusedPointIndex] = useState(null);
    const [selectedElement, setSelectedElement] = useState(null);
    const [selectedElementType, setSelectedElementType] = useState(null);





    const handleElementClick = (element) => {
        setSelectedElement(element);
        setSelectedElementType('plot'); // Assuming all selectable elements are plots for now
    };

    const updateElement = async () => {
        const updated = { ...layoutData };
        // const label = responseData?.find(i => i?.label === )
        updated.plots = updated.plots.map(p => {
            const data = p._id === selectedElement._id ? selectedElement : p
            return data
        }

        );
        try {
            console.log(selectedElement, 'hii');


            await axiosRequest({
                url: '/admin/venture/design/plot/' + layoutData?._id + '/' + selectedElement?._id,
                method: 'PATCH',
                data: {
                    ...selectedElement,
                    buyer: selectedElement?.status === 'unsold' ? undefined : selectedElement?.buyer
                },
            });
            setLayoutData(updated);
            setSelectedElement(null);
            setSelectedElementType(null);
            toast.success('Updated successfully');
        } catch (err) {
            toast.error(`Error: ${err.message || 'Operation failed'}`);
        }

    };


    return (
        <>
            <div className="flex items-center gap-2 px-4 py-2 bg-white shadow-sm border-b">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded hover:bg-gray-100 transition"
                >
                    <FaArrowLeft className="w-4 h-4 text-gray-600" />
                </button>
                <span className="text-sm text-gray-700">Back to Ventures</span>
                <span className="ml-auto text-xs text-gray-400">Venture ID: {ventureId}</span>

            </div>
            {layoutData?.plots?.length === 0 ? <div className=' flex items-center justify-center h-60'>
                <h4>Please add the design first!</h4>
            </div>
                :
                <div className="flex h-screen">

                    <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
                        {selectedElement && selectedElement?.type === 'plot' ? (
                            <div className="space-y-3">
                                <div className='flex items-center justify-between'>
                                    <h2 className="text-xl font-bold">Edit Plot</h2>
                                    <img src={DirectionImg} style={{ height: 75, width: 75 }} />
                                </div>
                                <label className='text-xs'>Status</label>
                                <select
                                    name="status"
                                    value={selectedElement.status || 'unsold'}
                                    onChange={(e) => setSelectedElement({ ...selectedElement, status: e.target.value })}
                                    className="select select-bordered w-full"
                                >
                                    <option value="unsold">Unsold</option>
                                    <option value="token">Token</option>
                                    <option value="agreement">Agreement</option>
                                    <option value="sold">Sold</option>
                                </select>
                                {selectedElement.status !== "unsold" && <>
                                    <label className='text-xs'>Buyer</label>
                                    <input
                                        value={selectedElement?.buyer?.name}
                                        placeholder='Enter buyer name'
                                        onChange={(e) => setSelectedElement({
                                            ...selectedElement, buyer: {
                                                name: e.target.value
                                            }
                                        })}
                                        className="input input-bordered w-full"
                                    />
                                </>}
                                <div className="flex justify-between mt-10">
                                    <button className="btn btn-outline btn-sm" onClick={() => setSelectedElement(null)}>Cancel</button>
                                    <button className="btn btn-primary btn-sm" onClick={updateElement}>Save</button>
                                </div>

                            </div>
                        ) : <div className=' h-64 text-center flex items-center justify-center'><span>Please select any plot to edit!</span></div>
                        }
                    </div>

                    <div className="flex-1 p-6 overflow-auto">
                        <div className="relative border border-gray-300 bg-white rounded-lg shadow-md" style={{ width: layoutData?.venture_id?.width, height: layoutData?.venture_id?.height }}>
                            <svg width={layoutData?.venture_id?.width} height={layoutData?.venture_id?.height} className="absolute top-0 left-0">
                                {[...plots]
                                    ?.sort((a, b) => {
                                        // Shapes first (lowest in render order)
                                        if (a.type === 'shape') return -1;
                                        if (b.type === 'shape') return 1;
                                        return 0;
                                    })?.map(plot => {
                                        const pointsString = plot.points.map(p => `${p.x},${p.y}`).join(' ');
                                        const centerX = plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
                                        const centerY = plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;

                                        {/* text */ }
                                        const xs = plot.points.map(p => p.x);
                                        const ys = plot.points.map(p => p.y);
                                        const width = Math.max(...xs) - Math.min(...xs);
                                        const height = Math.max(...ys) - Math.min(...ys);
                                        const rotate = height > width;
                                        let strokeColor = COLORS.plot.unsold
                                        if (plot?.type === 'park') {
                                            strokeColor = COLORS.park
                                        } else if (plot?.type === 'road') {
                                            strokeColor = COLORS.road
                                        } else if (plot?.type === 'shape') {
                                            strokeColor = 'white'
                                        } else if (plot?.type === 'other') {
                                            strokeColor = COLORS.other
                                        }
                                        else {
                                            if (plot?.status === 'unsold') {
                                                strokeColor = COLORS.plot.unsold
                                            } else if (plot?.status === 'sold') {
                                                strokeColor = COLORS.plot.sold
                                            } else {
                                                strokeColor = COLORS.plot.agreement
                                            }
                                        }
                                        return (
                                            <g key={plot.id} style={{ cursor: 'pointer' }} onClick={() => handleElementClick(plot)}>
                                                <polygon
                                                    points={pointsString}
                                                    fill={strokeColor}
                                                    stroke="#4a5568"
                                                    strokeWidth={1.5}
                                                    opacity="0.9"
                                                />
                                                <text
                                                    x={centerX}
                                                    y={centerY}
                                                    fontSize={plot?.type === 'road' ? 10 : 12}
                                                    fontWeight="bold"
                                                    textAnchor="middle"
                                                    alignmentBaseline="middle"
                                                    fill={(plot?.type === 'road') ? '#ffffff' : '#000000'}
                                                    transform={
                                                        (plot?.type === 'plot' || plot?.type === 'park')
                                                            ? undefined
                                                            : rotate
                                                                ? `rotate(-90 ${centerX} ${centerY})`
                                                                : undefined
                                                    }
                                                >
                                                    {plot?.label}
                                                    {/* {plot?.type === 'road' ? ' - '.repeat((height > width ? height : width) / 10) : plot.label} */}
                                                </text>

                                            </g>
                                        );
                                    })}
                                {selectedElement?.points && selectedElementType === 'plot' && selectedElement.points.map((p, idx) => (
                                    <circle
                                        key={`drag-edit-${idx}`}
                                        cx={p.x}
                                        cy={p.y}
                                        r={6}
                                        fill={idx === focusedPointIndex ? 'red' : 'blue'}
                                        stroke="#000"
                                        strokeWidth={1}
                                        style={{ cursor: 'pointer' }}
                                    // onMouseDown={() => handleMouseDown(idx, 'edit')}
                                    />
                                ))}


                            </svg>
                        </div>
                    </div>
                </div>
            }
        </>
    );
};

export default LayoutPlanner;