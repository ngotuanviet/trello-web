const React = require('react')

const SvgMock = React.forwardRef((props, ref) => {
  return React.createElement('svg', { ref, 'data-testid': 'svg-mock', ...props })
})

SvgMock.displayName = 'SvgMock'
SvgMock.toString = () => 'test-file-stub'

module.exports = SvgMock
module.exports.default = SvgMock
module.exports.ReactComponent = SvgMock
