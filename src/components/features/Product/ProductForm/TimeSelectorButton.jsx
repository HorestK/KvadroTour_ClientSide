const DEFAULT_STYLE = 'border border-[#D1D5DB]'
const SELECTED_STYLE = 'bg-[#FFF7ED] border border-[#F97316]'
const DISABLED_STYLE = 'border border-[#D1D5DB]'

export default function TimeSelectorButton({value = '', disabled = false, selected = false}) {
    const fontColor = selected ? 'text-[#EA580C]' : (disabled ? 'text-[#9CA3AF]' : '')
    const currentStyle = selected ? SELECTED_STYLE : DEFAULT_STYLE

    return disabled ?
        <button type='button'
                disabled={true}
                className={`flex justify-center w-full py-2.5 rounded-lg ${DEFAULT_STYLE}`}>
            <span className={`text-xs font-bold ${fontColor}`}>{value}</span>
        </button>
        :
        <button type='button'
                className={`flex justify-center w-full py-2.5 rounded-lg ${currentStyle}`}>
            <span className={`text-xs font-bold ${fontColor}`}>{value}</span>
        </button>
}