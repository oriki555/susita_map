var wms_layers = [];

var lyr_susita_20cm_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'susita_20cm<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/susita_20cm_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [3968372.819130, 3864602.880085, 3971326.244837, 3866869.364128]
        })
    });
var format_Water_Channels_1 = new ol.format.GeoJSON();
var features_Water_Channels_1 = format_Water_Channels_1.readFeatures(json_Water_Channels_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Water_Channels_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Water_Channels_1.addFeatures(features_Water_Channels_1);
var lyr_Water_Channels_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Water_Channels_1, 
                style: style_Water_Channels_1,
                popuplayertitle: 'Water_Channels',
                interactive: true,
                title: '<img src="styles/legend/Water_Channels_1.png" /> Water_Channels'
            });
var format_Springs_2 = new ol.format.GeoJSON();
var features_Springs_2 = format_Springs_2.readFeatures(json_Springs_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Springs_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Springs_2.addFeatures(features_Springs_2);
var lyr_Springs_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Springs_2, 
                style: style_Springs_2,
                popuplayertitle: 'Springs',
                interactive: true,
                title: '<img src="styles/legend/Springs_2.png" /> Springs'
            });
var format_susita_water_cisterns1susita_water_cisterns_3 = new ol.format.GeoJSON();
var features_susita_water_cisterns1susita_water_cisterns_3 = format_susita_water_cisterns1susita_water_cisterns_3.readFeatures(json_susita_water_cisterns1susita_water_cisterns_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_susita_water_cisterns1susita_water_cisterns_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_susita_water_cisterns1susita_water_cisterns_3.addFeatures(features_susita_water_cisterns1susita_water_cisterns_3);
var lyr_susita_water_cisterns1susita_water_cisterns_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_susita_water_cisterns1susita_water_cisterns_3, 
                style: style_susita_water_cisterns1susita_water_cisterns_3,
                popuplayertitle: 'susita_water_cisterns1 — susita_water_cisterns',
                interactive: true,
                title: '<img src="styles/legend/susita_water_cisterns1susita_water_cisterns_3.png" /> susita_water_cisterns1 — susita_water_cisterns'
            });
var format_Pointsfromtable_4 = new ol.format.GeoJSON();
var features_Pointsfromtable_4 = format_Pointsfromtable_4.readFeatures(json_Pointsfromtable_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pointsfromtable_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pointsfromtable_4.addFeatures(features_Pointsfromtable_4);
var lyr_Pointsfromtable_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pointsfromtable_4, 
                style: style_Pointsfromtable_4,
                popuplayertitle: 'Points from table',
                interactive: true,
                title: '<img src="styles/legend/Pointsfromtable_4.png" /> Points from table'
            });
var format_Pointsfromtable_5 = new ol.format.GeoJSON();
var features_Pointsfromtable_5 = format_Pointsfromtable_5.readFeatures(json_Pointsfromtable_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pointsfromtable_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pointsfromtable_5.addFeatures(features_Pointsfromtable_5);
var lyr_Pointsfromtable_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pointsfromtable_5, 
                style: style_Pointsfromtable_5,
                popuplayertitle: 'Points from table',
                interactive: true,
                title: '<img src="styles/legend/Pointsfromtable_5.png" /> Points from table'
            });
var format_Pointsfromtable_6 = new ol.format.GeoJSON();
var features_Pointsfromtable_6 = format_Pointsfromtable_6.readFeatures(json_Pointsfromtable_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pointsfromtable_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pointsfromtable_6.addFeatures(features_Pointsfromtable_6);
var lyr_Pointsfromtable_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pointsfromtable_6, 
                style: style_Pointsfromtable_6,
                popuplayertitle: 'Points from table',
                interactive: true,
                title: '<img src="styles/legend/Pointsfromtable_6.png" /> Points from table'
            });
var format_Water_Catchments_7 = new ol.format.GeoJSON();
var features_Water_Catchments_7 = format_Water_Catchments_7.readFeatures(json_Water_Catchments_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Water_Catchments_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Water_Catchments_7.addFeatures(features_Water_Catchments_7);
var lyr_Water_Catchments_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Water_Catchments_7, 
                style: style_Water_Catchments_7,
                popuplayertitle: 'Water_Catchments',
                interactive: true,
                title: '<img src="styles/legend/Water_Catchments_7.png" /> Water_Catchments'
            });
var group_group1 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'group1'});
var group_subgroup1 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'sub-group1'});

lyr_susita_20cm_0.setVisible(true);lyr_Water_Channels_1.setVisible(true);lyr_Springs_2.setVisible(true);lyr_susita_water_cisterns1susita_water_cisterns_3.setVisible(true);lyr_Pointsfromtable_4.setVisible(true);lyr_Pointsfromtable_5.setVisible(true);lyr_Pointsfromtable_6.setVisible(true);lyr_Water_Catchments_7.setVisible(true);
var layersList = [lyr_susita_20cm_0,lyr_Water_Channels_1,lyr_Springs_2,lyr_susita_water_cisterns1susita_water_cisterns_3,lyr_Pointsfromtable_4,lyr_Pointsfromtable_5,lyr_Pointsfromtable_6,lyr_Water_Catchments_7];
lyr_Water_Channels_1.set('fieldAliases', {'fid': 'fid', 'channel_id': 'channel_id', 'type': 'type', 'width_m': 'width_m', 'depth_m': 'depth_m', 'slope_pct': 'slope_pct', 'source': 'source', 'certainty': 'certainty', 'notes': 'notes', });
lyr_Springs_2.set('fieldAliases', {'fid': 'fid', 'Spring_id': 'Spring_id', 'name': 'name', 'status': 'status', 'flow_lpm': 'flow_lpm', 'seasonality': 'seasonality', 'water_quality': 'water_quality', 'access': 'access', 'distance_to_susita_km': 'distance_to_susita_km', 'certainty': 'certainty', 'source': 'source', 'image': 'image', 'notes': 'notes', });
lyr_susita_water_cisterns1susita_water_cisterns_3.set('fieldAliases', {'fid': 'fid', 'cistern_id': 'cistern_id', 'name': 'name', 'depth_m': 'depth_m', 'volume_est_m3': 'volume_est_m3', 'condition': 'condition', 'period': 'period', 'certainty': 'certainty', 'source': 'source', 'notes': 'notes', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', });
lyr_Pointsfromtable_4.set('fieldAliases', {'fid': 'fid', 'cistern_id': 'cistern_id', 'name': 'name', 'depth_m': 'depth_m', 'volume_est_m3': 'volume_est_m3', 'condition': 'condition', 'period': 'period', 'certainty': 'certainty', 'source': 'source', 'notes': 'notes', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', });
lyr_Pointsfromtable_5.set('fieldAliases', {'fid': 'fid', 'cistern_id': 'cistern_id', 'name': 'name', 'depth_m': 'depth_m', 'volume_est_m3': 'volume_est_m3', 'condition': 'condition', 'period': 'period', 'certainty': 'certainty', 'source': 'source', 'notes': 'notes', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', });
lyr_Pointsfromtable_6.set('fieldAliases', {'fid': 'fid', 'cistern_id': 'cistern_id', 'name': 'name', 'depth_m': 'depth_m', 'volume_est_m3': 'volume_est_m3', 'condition': 'condition', 'period': 'period', 'certainty': 'certainty', 'source': 'source', 'notes': 'notes', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', });
lyr_Water_Catchments_7.set('fieldAliases', {'fid': 'fid', 'Catchment_id': 'Catchment_id', 'cistern_id': 'cistern_id', 'area_m2': 'area_m2', 'method': 'method', 'cerainty': 'cerainty', 'notes': 'notes', });
lyr_Water_Channels_1.set('fieldImages', {'fid': '', 'channel_id': '', 'type': '', 'width_m': '', 'depth_m': '', 'slope_pct': '', 'source': '', 'certainty': '', 'notes': '', });
lyr_Springs_2.set('fieldImages', {'fid': '', 'Spring_id': '', 'name': '', 'status': '', 'flow_lpm': '', 'seasonality': '', 'water_quality': '', 'access': '', 'distance_to_susita_km': '', 'certainty': '', 'source': '', 'image': '', 'notes': '', });
lyr_susita_water_cisterns1susita_water_cisterns_3.set('fieldImages', {'fid': 'TextEdit', 'cistern_id': 'TextEdit', 'name': 'TextEdit', 'depth_m': 'TextEdit', 'volume_est_m3': 'TextEdit', 'condition': 'TextEdit', 'period': 'TextEdit', 'certainty': 'TextEdit', 'source': 'TextEdit', 'notes': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'alt': 'TextEdit', });
lyr_Pointsfromtable_4.set('fieldImages', {'fid': '', 'cistern_id': '', 'name': '', 'depth_m': '', 'volume_est_m3': '', 'condition': '', 'period': '', 'certainty': '', 'source': '', 'notes': '', 'lat': '', 'lon': '', 'alt': '', });
lyr_Pointsfromtable_5.set('fieldImages', {'fid': '', 'cistern_id': '', 'name': '', 'depth_m': '', 'volume_est_m3': '', 'condition': '', 'period': '', 'certainty': '', 'source': '', 'notes': '', 'lat': '', 'lon': '', 'alt': '', });
lyr_Pointsfromtable_6.set('fieldImages', {'fid': 'TextEdit', 'cistern_id': 'TextEdit', 'name': 'TextEdit', 'depth_m': 'TextEdit', 'volume_est_m3': 'TextEdit', 'condition': 'TextEdit', 'period': 'TextEdit', 'certainty': 'TextEdit', 'source': 'TextEdit', 'notes': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'alt': 'TextEdit', });
lyr_Water_Catchments_7.set('fieldImages', {'fid': '', 'Catchment_id': '', 'cistern_id': '', 'area_m2': '', 'method': '', 'cerainty': '', 'notes': '', });
lyr_Water_Channels_1.set('fieldLabels', {'fid': 'no label', 'channel_id': 'no label', 'type': 'no label', 'width_m': 'no label', 'depth_m': 'no label', 'slope_pct': 'no label', 'source': 'no label', 'certainty': 'no label', 'notes': 'no label', });
lyr_Springs_2.set('fieldLabels', {'fid': 'no label', 'Spring_id': 'no label', 'name': 'no label', 'status': 'no label', 'flow_lpm': 'no label', 'seasonality': 'no label', 'water_quality': 'no label', 'access': 'no label', 'distance_to_susita_km': 'no label', 'certainty': 'no label', 'source': 'no label', 'image': 'no label', 'notes': 'no label', });
lyr_susita_water_cisterns1susita_water_cisterns_3.set('fieldLabels', {'fid': 'no label', 'cistern_id': 'no label', 'name': 'no label', 'depth_m': 'no label', 'volume_est_m3': 'no label', 'condition': 'no label', 'period': 'no label', 'certainty': 'no label', 'source': 'no label', 'notes': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', });
lyr_Pointsfromtable_4.set('fieldLabels', {'fid': 'no label', 'cistern_id': 'no label', 'name': 'no label', 'depth_m': 'no label', 'volume_est_m3': 'no label', 'condition': 'no label', 'period': 'no label', 'certainty': 'no label', 'source': 'no label', 'notes': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', });
lyr_Pointsfromtable_5.set('fieldLabels', {'fid': 'no label', 'cistern_id': 'no label', 'name': 'no label', 'depth_m': 'no label', 'volume_est_m3': 'no label', 'condition': 'no label', 'period': 'no label', 'certainty': 'no label', 'source': 'no label', 'notes': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', });
lyr_Pointsfromtable_6.set('fieldLabels', {'fid': 'no label', 'cistern_id': 'no label', 'name': 'no label', 'depth_m': 'no label', 'volume_est_m3': 'no label', 'condition': 'no label', 'period': 'no label', 'certainty': 'no label', 'source': 'no label', 'notes': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', });
lyr_Water_Catchments_7.set('fieldLabels', {'fid': 'no label', 'Catchment_id': 'no label', 'cistern_id': 'no label', 'area_m2': 'no label', 'method': 'no label', 'cerainty': 'no label', 'notes': 'no label', });
lyr_Water_Catchments_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});