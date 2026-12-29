var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_diangopoly_1 = new ol.format.GeoJSON();
var features_diangopoly_1 = format_diangopoly_1.readFeatures(json_diangopoly_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_diangopoly_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_diangopoly_1.addFeatures(features_diangopoly_1);
var lyr_diangopoly_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_diangopoly_1, 
                style: style_diangopoly_1,
                popuplayertitle: 'diango poly',
                interactive: true,
                title: '<img src="styles/legend/diangopoly_1.png" /> diango poly'
            });
var format_Manjaba_2 = new ol.format.GeoJSON();
var features_Manjaba_2 = format_Manjaba_2.readFeatures(json_Manjaba_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manjaba_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manjaba_2.addFeatures(features_Manjaba_2);
var lyr_Manjaba_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manjaba_2, 
                style: style_Manjaba_2,
                popuplayertitle: 'Manjaba',
                interactive: true,
                title: '<img src="styles/legend/Manjaba_2.png" /> Manjaba'
            });
var format_Amenadiango_3 = new ol.format.GeoJSON();
var features_Amenadiango_3 = format_Amenadiango_3.readFeatures(json_Amenadiango_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Amenadiango_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Amenadiango_3.addFeatures(features_Amenadiango_3);
var lyr_Amenadiango_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Amenadiango_3, 
                style: style_Amenadiango_3,
                popuplayertitle: 'Amena diango',
                interactive: true,
                title: '<img src="styles/legend/Amenadiango_3.png" /> Amena diango'
            });
var format_RUISDIA_4 = new ol.format.GeoJSON();
var features_RUISDIA_4 = format_RUISDIA_4.readFeatures(json_RUISDIA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RUISDIA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RUISDIA_4.addFeatures(features_RUISDIA_4);
var lyr_RUISDIA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RUISDIA_4, 
                style: style_RUISDIA_4,
                popuplayertitle: 'RUIS DIA',
                interactive: true,
                title: '<img src="styles/legend/RUISDIA_4.png" /> RUIS DIA'
            });
var format_numdiango_5 = new ol.format.GeoJSON();
var features_numdiango_5 = format_numdiango_5.readFeatures(json_numdiango_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_numdiango_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_numdiango_5.addFeatures(features_numdiango_5);
var lyr_numdiango_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_numdiango_5, 
                style: style_numdiango_5,
                popuplayertitle: 'num diango.',
                interactive: true,
                title: '<img src="styles/legend/numdiango_5.png" /> num diango.'
            });
var format_polymanjabaphaseB_6 = new ol.format.GeoJSON();
var features_polymanjabaphaseB_6 = format_polymanjabaphaseB_6.readFeatures(json_polymanjabaphaseB_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polymanjabaphaseB_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polymanjabaphaseB_6.addFeatures(features_polymanjabaphaseB_6);
var lyr_polymanjabaphaseB_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polymanjabaphaseB_6, 
                style: style_polymanjabaphaseB_6,
                popuplayertitle: 'poly manjaba phase B',
                interactive: true,
                title: '<img src="styles/legend/polymanjabaphaseB_6.png" /> poly manjaba phase B'
            });
var format_terrain_7 = new ol.format.GeoJSON();
var features_terrain_7 = format_terrain_7.readFeatures(json_terrain_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_terrain_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_terrain_7.addFeatures(features_terrain_7);
var lyr_terrain_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_terrain_7, 
                style: style_terrain_7,
                popuplayertitle: 'terrain',
                interactive: true,
                title: '<img src="styles/legend/terrain_7.png" /> terrain'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_diangopoly_1.setVisible(true);lyr_Manjaba_2.setVisible(true);lyr_Amenadiango_3.setVisible(true);lyr_RUISDIA_4.setVisible(true);lyr_numdiango_5.setVisible(true);lyr_polymanjabaphaseB_6.setVisible(true);lyr_terrain_7.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_diangopoly_1,lyr_Manjaba_2,lyr_Amenadiango_3,lyr_RUISDIA_4,lyr_numdiango_5,lyr_polymanjabaphaseB_6,lyr_terrain_7];
lyr_diangopoly_1.set('fieldAliases', {'di': 'di', });
lyr_Manjaba_2.set('fieldAliases', {'conf': 'conf', });
lyr_Amenadiango_3.set('fieldAliases', {'AMEN': 'AMEN', });
lyr_RUISDIA_4.set('fieldAliases', {'F': 'F', });
lyr_numdiango_5.set('fieldAliases', {'NN': 'NN', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_labelrotation': 'auxiliary_storage_labeling_labelrotation', });
lyr_polymanjabaphaseB_6.set('fieldAliases', {'ma': 'ma', });
lyr_terrain_7.set('fieldAliases', {'terr': 'terr', });
lyr_diangopoly_1.set('fieldImages', {'di': '', });
lyr_Manjaba_2.set('fieldImages', {'conf': '', });
lyr_Amenadiango_3.set('fieldImages', {'AMEN': '', });
lyr_RUISDIA_4.set('fieldImages', {'F': '', });
lyr_numdiango_5.set('fieldImages', {'NN': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_labelrotation': 'Hidden', });
lyr_polymanjabaphaseB_6.set('fieldImages', {'ma': '', });
lyr_terrain_7.set('fieldImages', {'terr': '', });
lyr_diangopoly_1.set('fieldLabels', {'di': 'inline label - always visible', });
lyr_Manjaba_2.set('fieldLabels', {'conf': 'no label', });
lyr_Amenadiango_3.set('fieldLabels', {'AMEN': 'no label', });
lyr_RUISDIA_4.set('fieldLabels', {'F': 'header label - always visible', });
lyr_numdiango_5.set('fieldLabels', {'NN': 'inline label - always visible', });
lyr_polymanjabaphaseB_6.set('fieldLabels', {'ma': 'no label', });
lyr_terrain_7.set('fieldLabels', {'terr': 'inline label - always visible', });
lyr_terrain_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});