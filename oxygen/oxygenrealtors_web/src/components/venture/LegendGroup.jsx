import React from 'react'
import { COLORS } from '../../libs/Constant';

function LegendGroup() {
    return (
        <div className="px-4 pb-4 flex items-center justify-center mb-3">
            <div className="flex flex-wrap gap-4 text-sm">
                <LegendBox color={COLORS.plot.sold} label="Sold" />
                <LegendBox color={COLORS.plot.unsold} label="Unsold" />
                <LegendBox color={COLORS.plot.token} label="Token/Agreement" />
                <LegendBox color={COLORS.park} label="Park" />
                <LegendBox color={COLORS.road} label="Road" />
            </div>
        </div>)
}

export default LegendGroup


const LegendBox = ({ color, label }) => (
    <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-sm border" style={{ backgroundColor: color }}></div>
        <span>{label}</span>
    </div>
);