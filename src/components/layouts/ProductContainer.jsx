export default function ProductContainer({className = '', children}){
    return (
        <div className={`px-4 ${className}`}>
            {children}
        </div>
    )
}