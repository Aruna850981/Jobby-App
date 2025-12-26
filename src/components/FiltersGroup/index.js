import {BsSearch} from 'react-icons/bs'
import ProfileDetails from '../ProfileDetails'
import './index.css'

const locationsList = [
  {label: 'Hyderabad', locationId: 'HYDERABAD'},
  {label: 'Bangalore', locationId: 'BANGALORE'},
  {label: 'Chennai', locationId: 'CHENNAI'},
  {label: 'Delhi', locationId: 'DELHI'},
  {label: 'Mumbai', locationId: 'MUMBAI'},
]

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    changeSearchInput,
    searchInput,
    getJobs,
    changeSalary,
    changeEmployeeList,
    changeLocation,
  } = props

  const onChangeSearch = event => {
    changeSearchInput(event)
  }

  const onEnterSearch = event => {
    if (event.key === 'Enter') {
      getJobs()
    }
  }

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        value={searchInput}
        onChange={onChangeSearch}
        onKeyDown={onEnterSearch}
      />
      <button
        type="button"
        data-testid="searchButton"
        className="search-button-container"
        onClick={getJobs}
      >
        <BsSearch className="search-icon" />
      </button>
    </div>
  )

  const renderEmploymentTypes = () => (
    <div className="employment-type-container">
      <h1 className="employment-type-heading">Type of Employment</h1>
      <ul className="employment-type-list-container">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId} className="employee-item">
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              onChange={changeEmployeeList} // pass event
            />
            <label htmlFor={each.employmentTypeId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderSalaryRange = () => (
    <div className="salary-range-container">
      <h1 className="salary-range-heading">Salary Range</h1>
      <ul className="salary-range-list-container">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId} className="salary-item">
            <input
              type="radio"
              id={each.salaryRangeId}
              name="salary"
              value={each.salaryRangeId}
              onChange={event => changeSalary(event.target.value)}
            />
            <label htmlFor={each.salaryRangeId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderLocationFilter = () => (
    <div className="location-container">
      <h1 className="location-heading">Location</h1>
      <ul className="location-list-container">
        {locationsList.map(each => (
          <li key={each.locationId} className="location-item">
            <input
              type="checkbox"
              id={each.locationId}
              value={each.locationId}
              onChange={changeLocation} // pass event
            />
            <label htmlFor={each.locationId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      <ProfileDetails />
      <hr className="horizontal-line" />
      {renderEmploymentTypes()}
      <hr className="horizontal-line" />
      {renderSalaryRange()}
      <hr className="horizontal-line" />
      {renderLocationFilter()}
    </div>
  )
}

export default FiltersGroup
