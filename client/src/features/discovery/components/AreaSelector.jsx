function AreaSelector({
  areas,
  selectedArea,
  onAreaChange,
  onUseLocation,
  locationMessage,
  locationStatus,
}) {
  return (
    <div className="discovery-area-control">
      <label className="discovery-control-label" htmlFor="discovery-area">
        <span className="discovery-control-icon" aria-hidden="true">⌖</span>
        Choose an area
      </label>
      <select
        id="discovery-area"
        onChange={(event) => onAreaChange(event.target.value)}
        value={selectedArea}
      >
        <option value="">All areas</option>
        {areas.map((area) => (
          <option key={area} value={area}>{area}</option>
        ))}
      </select>
      <button
        className="discovery-location-button"
        disabled={locationStatus === 'requesting'}
        onClick={onUseLocation}
        type="button"
      >
        <span aria-hidden="true">◎</span>
        {locationStatus === 'requesting' ? 'Finding location…' : 'Use my location'}
      </button>
      {locationMessage && (
        <p
          className={`discovery-location-message${locationStatus === 'denied' || locationStatus === 'unavailable' ? ' is-warning' : ''}`}
          role="status"
        >
          {locationMessage}
        </p>
      )}
    </div>
  )
}

export default AreaSelector
