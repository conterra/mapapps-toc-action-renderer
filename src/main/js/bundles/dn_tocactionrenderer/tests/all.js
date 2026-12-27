/*
 * Copyright (C) 2025 con terra GmbH (info@conterra.de)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *         http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/* global describe, it, beforeEach, afterEach */
import { assert } from "chai";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import { fromJSON } from "@arcgis/core/renderers/support/jsonUtils";
import { TocRendererChangerController } from "../TocRendererChangerController";

describe("TocRendererChangerController reset renderer", () => {
    let layer;

    beforeEach(() => {
        layer = new FeatureLayer({ fields: [], geometryType: "point" });
    });

    afterEach(() => layer.destroy());

    function openWidget() {
        const model = {
            watch(name, callback) {
                if (name === "selectedLayerId") {
                    callback({ value: layer.id });
                }
            },
            set(name, value) {
                this[name] = value;
            }
        };
        const map = { findLayerById: () => layer };
        return new TocRendererChangerController({ $refs: {} }, { map }, model);
    }

    function marker(size) {
        return { type: "simple", symbol: { type: "simple-marker", size } };
    }

    it("keeps the first renderer on the layer across edits and controller recreation", () => {
        layer.renderer = marker(6);
        openWidget();
        layer.renderer.symbol.size = 12;
        assert.strictEqual(layer.tocOriginalRenderer.symbol.size, 6);

        const controller = openWidget();
        controller.resetRenderer();
        assert.strictEqual(layer.renderer.symbol.size, 6);
        layer.renderer.symbol.size = 18;
        controller.resetRenderer();
        assert.strictEqual(layer.renderer.symbol.size, 6);
    });

    it("uses the original renderer restored from app state", () => {
        layer.renderer = marker(6);
        layer.tocOriginalRenderer = fromJSON(layer.renderer.toJSON());
        layer.renderer = marker(12);
        openWidget().resetRenderer();
        assert.strictEqual(layer.renderer.symbol.size, 6);
    });

    it("remembers that the layer initially had no renderer", () => {
        openWidget();
        assert.isNull(layer.tocOriginalRenderer);
        layer.renderer = marker(12);
        openWidget().resetRenderer();
        assert.isNull(layer.renderer);
    });
});
