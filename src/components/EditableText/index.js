import {Component} from 'react'

class EditableText extends Component {
  state = {
    textInput: '',
    paraMsg: '',
    searchFun: false,
  }

  onSaveButton = () => {
    const {textInput} = this.state
    this.setState({paraMsg: textInput, searchFun: true})
  }

  onEditButton = () => {
    const {textInput} = this.state
    this.setState({paraMsg: textInput, searchFun: false})
  }

  onTextChange = event => {
    this.setState({textInput: event.target.value})
  }

  render() {
    const {textInput, paraMsg, searchFun} = this.state
    return (
      <div>
        <div>
          <h1>Editable Text Input</h1>
          {!searchFun ? (
            <div>
              <input
                type="text"
                onChange={this.onTextChange}
                value={textInput}
              />
              <button type="button" onClick={this.onSaveButton}>
                Save
              </button>
            </div>
          ) : (
            <div>
              <p>{paraMsg}</p>
              <button type="button" onClick={this.onEditButton}>
                Edit
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
}
export default EditableText
