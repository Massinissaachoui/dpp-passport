import { TableInput } from "../../components/form/TableInput.jsx";
import { FIELD_KIND } from "../../config/passport_section.js"
import { formatDate, formatDateForInput } from "../../utils/format.js";

const { TEXT, NUMBER, PERCENT, MEASURE, RANGE, BOOLEAN, LINK, LINKS, LIST, TABLE, DATE} = FIELD_KIND;


export function renderInput(value,field,onChange,id, update=false) {
    const { kind, key, columns} = field;
    switch (kind) {

        case TEXT:
            if(update && key === "upi"){
                return(
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            id={key}
                            value={value ?? ""}
                            className="h-10 px-3 pr-9 w-full rounded-lg border border-line-soft bg-[#F7F9FA] text-sm text-ink-muted cursor-not-allowed"
                            disabled
                        ></input>
                        <p className="text-xs text-ink-muted">Non modifiable, le passeport est en circulation</p>
                    </div>
                )
            }
            return(
                <input
                    type="text"
                    id={key}
                    value={value ?? ""}
                    onChange={(e)=>onChange(e.target.value, `${id}.${key}`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                />
            );

        case NUMBER:
            return(
                 <input
                    type="number"
                    id={key}
                    value={value ?? ""}
                    onChange={(e)=>onChange(e.target.value,  `${id}.${key}`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                />
            )

        case PERCENT:
            return (
                 <input
                    type="number"
                    id={key}
                    value={value ?? ""}
                    onChange={(e)=>onChange(e.target.value,  `${id}.${key}`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                />
            );
            
        case MEASURE:
            return(
                <div className="flex gap-1 min-w-0">
                     <input
                    type="munber"
                    id={key}
                    value={value?.["value"] ?? ""}
                    onChange={(e)=>onChange(e.target.value,  `${id}.${key}.value`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    placeholder="Mesure"
                />
                 <input
                    type="text"
                    id={key}
                    value={value?.["unit"] ?? ""}
                    onChange={(e)=>onChange(e.target.value,  `${id}.${key}.unit`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    placeholder="Unité"
                />
                </div>
            )

        case RANGE:
            return(
                <div className="flex gap-1 min-w-0">
                    <input
                    type="number"
                    id={key}
                    value={value?.["min"] ?? ""}
                    onChange={(e)=>onChange(e.target.value, `${id}.${key}.min`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    placeholder="min"
                    />
                    <input
                    type="number"
                    id={key}
                    value={value?.["max"] ?? ""}
                    onChange={(e)=>onChange(e.target.value, `${id}.${key}.max`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    placeholder="max"
                    />
                    <input
                    type="text"
                    id={key}
                    value={value?.["unit"] ?? ""}
                    onChange={(e)=>onChange(e.target.value, `${id}.${key}.unit`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    placeholder="unit"
                    />
                </div>
            )

        case BOOLEAN:
            return(
                <div className="flex gap-1">
                    <input
                    type="checkbox"
                    id={key}
                    value={value ?? onChange(false,`${id}.${key}`)}
                    onChange={(e)=>onChange(e.target.checked,  `${id}.${key}`)}
                    className="h-5 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    />
                    <span className="text-ink-muted">Oui</span>
                </div>
            )

        case LINK:
            return (
                <input
                    type="text"
                    id={key}
                    value={value ?? ""}
                    onChange={(e)=>onChange(e.target.value,  `${id}.${key}`)}
                    className="h-5 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                    placeholder="https://..."
                />
            );

        case LINKS:
            return (
                <textarea
                id={field.key}
                rows={4}
                value={(value ?? []).join('\n')}
                onChange={(e) => onChange(e.target.value.split('\n'), `${id}.${key}`)}
                className="px-3 py-2 border border-line rounded-lg text-sm text-ink resize-y min-w-0 min-h-0"
                />
            );

        case LIST:
            return (
                <textarea
                    id={field.key}
                    rows={4}
                    value={(value ?? []).join('\n')}
                    onChange={(e) => onChange(e.target.value.split('\n'),  `${id}.${key}`)}
                    className="px-3 py-2 border border-line rounded-lg text-sm text-ink resize-y min-w-0 min-h-0"
                />
            );

        case TABLE:
            return(
                <TableInput value={value} columns={columns} onChange={onChange} id={`${id}.${key}`}/>
            );

        case DATE:
            return(
                <input
                    type="date"
                    id={key}
                    value={formatDateForInput(value) ?? formatDateForInput("")}
                    onChange={(e)=>onChange(e.target.value, `${id}.${key}`)}
                    className="h-10 px-3 border border-line rounded-lg text-sm text-ink min-w-0 min-h-0"
                />
            );

        default:
            return null;
    }
}