# dn_tocactionrenderer

This bundle adds another action to the TOC which allows to customize the renderer of a layer.

## Usage

1. Install the vue-color bundle: https://github.com/conterra/mapapps-vue-color
2. Add the dn_tocactionrenderer bundle to your app.
3. Add the action _change-renderer-action_ to the toc actions

```json
"toc": {
    "Config": {
        "actions": [
            "show-description",
            "zoom-to-extent",
            "activate-children",
            "deactivate-children",
            "change-opacity",
            "show-copyright",
            "change-renderer-action"
        ]
    }
}
```

There are no further configurations necessary or possible via the app.json.

Open the widget via the TOC. The action is called "Change Renderer" and is available for all FeatureLayers.

## App state

The first time the widget opens, it stores a copy of the current renderer on `layer.tocOriginalRenderer`.
Reset always uses a fresh copy of this renderer. A value of `null` means the layer originally had no renderer.

To preserve the reset target in your app state, save `layer.tocOriginalRenderer.toJSON()` separately from
the current renderer. Preserve `null` and omit the property if it is still `undefined`.
Before reopening the widget, restore the saved renderer to `layer.tocOriginalRenderer` using
`fromJSON` from `@arcgis/core/renderers/support/jsonUtils`, or assign `null` for an empty snapshot.
