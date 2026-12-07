const DEFAULT_AREAS = ['Riverside', 'Maple Quarter', 'Harbor District', 'Oakwood'];

export function AreaSelector({
  area,
  areas = [],
  onAreaChange,
  geoStatus,
  geoMessage,
  onRequestLocation,
  onClearLocation,
}) {
  const areaOptions = [...new Set([...DEFAULT_AREAS, ...areas])].sort();

  return (
    <div className="discovery-area-bar">
      <label className="discovery-select-field">
        <span>Neighborhood / Area</span>
        <select
          aria-label="Select neighborhood area"
          value={area}
          onChange={(event) => onAreaChange(event.target.value)}
        >
          <option value="all">All neighborhoods</option>
          {areaOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <div className="discovery-geo-controls">
        {geoStatus === 'granted' ? (
          <button
            className="discovery-geo-button is-active"
            onClick={onClearLocation}
            type="button"
          >
            <span aria-hidden="true">◎</span> Using live location (Clear)
          </button>
        ) : (
          <button
            className="discovery-geo-button"
            disabled={geoStatus === 'locating'}
            onClick={onRequestLocation}
            type="button"
          >
            <span aria-hidden="true">⌖</span>
            {geoStatus === 'locating' ? 'Checking location…' : 'Use my location'}
          </button>
        )}
        {geoMessage && (
          <p
            className={`discovery-geo-note${geoStatus === 'denied' || geoStatus === 'error' ? ' is-warning' : ''}`}
            role="status"
          >
            {geoMessage}
          </p>
        )}
      </div>
    </div>
  );
}
