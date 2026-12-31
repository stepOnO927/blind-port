// Keep CSS viewport size and real WebGL on CPU runners. Limit only the
// backing pixel count so SwiftShader can present frames during pointer input.
module.exports = async function qaPage(browser, viewport, timeout = 30000) {
  const software = process.env.BP_QA_SOFTWARE === '1'
  const page = await browser.newPage({ viewport, deviceScaleFactor: software ? 0.35 : 1 })
  page.setDefaultTimeout(software ? 90000 : timeout)
  return page
}

// Timed controls are replaced as the host speaks, and disappear altogether
// when the phase ends. Resolve and press in one DOM turn, then require the
// next control whether the player skipped or the timer already elapsed.
module.exports.advanceTimed = async function advanceTimed(page, action, next) {
  await page.evaluate(key => {
    const button = document.querySelector('[data-a="' + key + '"]')
    if (button?.getClientRects().length) {
      if (button.disabled) throw new Error('Disabled timed action: ' + key)
      button.click()
    }
  }, action)
  await page.locator(next).first().waitFor({ state: 'visible' })
}
