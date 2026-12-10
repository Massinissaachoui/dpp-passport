

function Field(props){
    const {label, value, style} = props
    
    return(
        <div className={`flex flex-col gap-1 min-w-0 ${style}`}>
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="text-sm text-ink break-words">{value ?? `-`}</dd>
        </div>
    )
}

export default Field