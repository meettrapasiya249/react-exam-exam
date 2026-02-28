import { useMemo, useState } from 'react'

const initial = { name: '', email: '', phone: '', image: '' }

const validate = (v) => {
    const e = {}
    if (!v.name || v.name.trim().length < 3) e.name = 'Name required (min 3 chars)'
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!v.email || !emailRegex.test(v.email)) e.email = 'Valid email required'
    const phoneRegex = /^[0-9]+$/
    if (!v.phone || !phoneRegex.test(v.phone)) e.phone = 'Only numbers allowed'
    try {
        new URL(v.image)
    } catch {
        e.image = 'Valid image URL required'
    }
    return e
}

export default function UserForm({ initialData, onSubmit, onCancel }) {
    const [values, setValues] = useState(initialData || initial)
    const [errors, setErrors] = useState({})

    const disabled = useMemo(() => Object.keys(validate(values)).length > 0, [values])

    const submit = (e) => {
        e.preventDefault()
        const v = validate(values)
        setErrors(v)
        if (Object.keys(v).length) return
        onSubmit(values, () => { setValues(initial); setErrors({}) })
    }

    return (
        <form className="form" onSubmit={submit}>
            <div className="row">
                <div className="field">
                    <label>Name</label>
                    <input value={values.name} onChange={e => setValues({ ...values, name: e.target.value })} />
                    {errors.name && <span className="err">{errors.name}</span>}
                </div>
                <div className="field">
                    <label>Email</label>
                    <input value={values.email} onChange={e => setValues({ ...values, email: e.target.value })} />
                    {errors.email && <span className="err">{errors.email}</span>}
                </div>
                <div className="field">
                    <label>Phone</label>
                    <input value={values.phone} onChange={e => setValues({ ...values, phone: e.target.value })} />
                    {errors.phone && <span className="err">{errors.phone}</span>}
                </div>
                <div className="field">
                    <label>Image URL</label>
                    <input value={values.image} onChange={e => setValues({ ...values, image: e.target.value })} />
                    {errors.image && <span className="err">{errors.image}</span>}
                </div>
            </div>
            <div className="actions">
                <button type="submit" disabled={disabled}>{initialData ? 'Update' : 'Add'}</button>
                {initialData && <button type="button" onClick={onCancel}>Cancel</button>}
            </div>
        </form>
    )
}