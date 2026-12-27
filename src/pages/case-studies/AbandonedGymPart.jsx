/* The heading of one part inside a section. Its line is cut into as many pieces as the section has parts; the amber ones show how far the reader has come.
   Used by 03 (three parts) and 04 (six parts); styles in abandonedGymOverview.css. */
export default function Part({ id, n, of, k, h, p }) {
  return (
    <header className="ag-part ag-row">
      <div className="ag-part__steps" aria-hidden="true">{Array.from({ length: of }, (_, i) => <i key={i} className={i < n - 1 ? 'is-past' : i === n - 1 ? 'is-now' : undefined} />)}</div>
      <div className="ag-part__h">
        <p className="ag-ov__k">{k}</p>
        <h3 id={id} data-rise="">{h}</h3>
      </div>
      <p className="ag-ov__p ag-part__p" data-rise="">{p}</p>
    </header>
  )
}
