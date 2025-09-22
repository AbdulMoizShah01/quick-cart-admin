import { Input, Label } from "reactstrap"


const NormalInput = ({ value, setValue, placeholder, className, label, type, options }) => {
    return (
        <div className={className}>
            <Label>{label}</Label>
            {type == "select" ? <Input type="select" value={value} onChange={(e) => setValue(e?.target?.value)}>
                {options?.map((i, k) => <option key={i} selected={value === i}>{i}</option>)}</Input> :
                <Input
                    value={value}
                    onChange={(e) => setValue(e?.target?.value)}
                    placeholder={placeholder}

                    type={type}
                />}
        </div>
    )
}

export default NormalInput