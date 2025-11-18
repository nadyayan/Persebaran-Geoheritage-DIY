var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_MalioKaliNgalang_1 = new ol.format.GeoJSON();
var features_MalioKaliNgalang_1 = format_MalioKaliNgalang_1.readFeatures(json_MalioKaliNgalang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioKaliNgalang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioKaliNgalang_1.addFeatures(features_MalioKaliNgalang_1);
var lyr_MalioKaliNgalang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioKaliNgalang_1, 
                style: style_MalioKaliNgalang_1,
                popuplayertitle: 'Malio-Kali Ngalang',
                interactive: true,
                title: '<img src="styles/legend/MalioKaliNgalang_1.png" /> Malio-Kali Ngalang'
            });
var format_MalioKiskendo_2 = new ol.format.GeoJSON();
var features_MalioKiskendo_2 = format_MalioKiskendo_2.readFeatures(json_MalioKiskendo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioKiskendo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioKiskendo_2.addFeatures(features_MalioKiskendo_2);
var lyr_MalioKiskendo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioKiskendo_2, 
                style: style_MalioKiskendo_2,
                popuplayertitle: 'Malio-Kiskendo',
                interactive: true,
                title: '<img src="styles/legend/MalioKiskendo_2.png" /> Malio-Kiskendo'
            });
var format_MalioKliripan_3 = new ol.format.GeoJSON();
var features_MalioKliripan_3 = format_MalioKliripan_3.readFeatures(json_MalioKliripan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioKliripan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioKliripan_3.addFeatures(features_MalioKliripan_3);
var lyr_MalioKliripan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioKliripan_3, 
                style: style_MalioKliripan_3,
                popuplayertitle: 'Malio-Kliripan',
                interactive: true,
                title: '<img src="styles/legend/MalioKliripan_3.png" /> Malio-Kliripan'
            });
var format_MalioLavaBantal_4 = new ol.format.GeoJSON();
var features_MalioLavaBantal_4 = format_MalioLavaBantal_4.readFeatures(json_MalioLavaBantal_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioLavaBantal_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioLavaBantal_4.addFeatures(features_MalioLavaBantal_4);
var lyr_MalioLavaBantal_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioLavaBantal_4, 
                style: style_MalioLavaBantal_4,
                popuplayertitle: 'Malio-Lava Bantal',
                interactive: true,
                title: '<img src="styles/legend/MalioLavaBantal_4.png" /> Malio-Lava Bantal'
            });
var format_MalioMangunan_5 = new ol.format.GeoJSON();
var features_MalioMangunan_5 = format_MalioMangunan_5.readFeatures(json_MalioMangunan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioMangunan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioMangunan_5.addFeatures(features_MalioMangunan_5);
var lyr_MalioMangunan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioMangunan_5, 
                style: style_MalioMangunan_5,
                popuplayertitle: 'Malio-Mangunan',
                interactive: true,
                title: '<img src="styles/legend/MalioMangunan_5.png" /> Malio-Mangunan'
            });
var format_MalioMengger_6 = new ol.format.GeoJSON();
var features_MalioMengger_6 = format_MalioMengger_6.readFeatures(json_MalioMengger_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioMengger_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioMengger_6.addFeatures(features_MalioMengger_6);
var lyr_MalioMengger_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioMengger_6, 
                style: style_MalioMengger_6,
                popuplayertitle: 'Malio-Mengger',
                interactive: true,
                title: '<img src="styles/legend/MalioMengger_6.png" /> Malio-Mengger'
            });
var format_MalioNanggulaneosen_7 = new ol.format.GeoJSON();
var features_MalioNanggulaneosen_7 = format_MalioNanggulaneosen_7.readFeatures(json_MalioNanggulaneosen_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioNanggulaneosen_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioNanggulaneosen_7.addFeatures(features_MalioNanggulaneosen_7);
var lyr_MalioNanggulaneosen_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioNanggulaneosen_7, 
                style: style_MalioNanggulaneosen_7,
                popuplayertitle: 'Malio-Nanggulan eosen',
                interactive: true,
                title: '<img src="styles/legend/MalioNanggulaneosen_7.png" /> Malio-Nanggulan eosen'
            });
var format_MalioNgelepen_8 = new ol.format.GeoJSON();
var features_MalioNgelepen_8 = format_MalioNgelepen_8.readFeatures(json_MalioNgelepen_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioNgelepen_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioNgelepen_8.addFeatures(features_MalioNgelepen_8);
var lyr_MalioNgelepen_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioNgelepen_8, 
                style: style_MalioNgelepen_8,
                popuplayertitle: 'Malio-Ngelepen',
                interactive: true,
                title: '<img src="styles/legend/MalioNgelepen_8.png" /> Malio-Ngelepen'
            });
var format_MalioNglanggeran_9 = new ol.format.GeoJSON();
var features_MalioNglanggeran_9 = format_MalioNglanggeran_9.readFeatures(json_MalioNglanggeran_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioNglanggeran_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioNglanggeran_9.addFeatures(features_MalioNglanggeran_9);
var lyr_MalioNglanggeran_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioNglanggeran_9, 
                style: style_MalioNglanggeran_9,
                popuplayertitle: 'Malio-Nglanggeran',
                interactive: true,
                title: '<img src="styles/legend/MalioNglanggeran_9.png" /> Malio-Nglanggeran'
            });
var format_MalioParangtritis_10 = new ol.format.GeoJSON();
var features_MalioParangtritis_10 = format_MalioParangtritis_10.readFeatures(json_MalioParangtritis_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioParangtritis_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioParangtritis_10.addFeatures(features_MalioParangtritis_10);
var lyr_MalioParangtritis_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioParangtritis_10, 
                style: style_MalioParangtritis_10,
                popuplayertitle: 'Malio-Parangtritis',
                interactive: true,
                title: '<img src="styles/legend/MalioParangtritis_10.png" /> Malio-Parangtritis'
            });
var format_MalioTurgo_11 = new ol.format.GeoJSON();
var features_MalioTurgo_11 = format_MalioTurgo_11.readFeatures(json_MalioTurgo_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioTurgo_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioTurgo_11.addFeatures(features_MalioTurgo_11);
var lyr_MalioTurgo_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioTurgo_11, 
                style: style_MalioTurgo_11,
                popuplayertitle: 'Malio-Turgo',
                interactive: true,
                title: '<img src="styles/legend/MalioTurgo_11.png" /> Malio-Turgo'
            });
var format_MalioWidosari_12 = new ol.format.GeoJSON();
var features_MalioWidosari_12 = format_MalioWidosari_12.readFeatures(json_MalioWidosari_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioWidosari_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioWidosari_12.addFeatures(features_MalioWidosari_12);
var lyr_MalioWidosari_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioWidosari_12, 
                style: style_MalioWidosari_12,
                popuplayertitle: 'Malio-Widosari',
                interactive: true,
                title: '<img src="styles/legend/MalioWidosari_12.png" /> Malio-Widosari'
            });
var format_MalioGnIreng_13 = new ol.format.GeoJSON();
var features_MalioGnIreng_13 = format_MalioGnIreng_13.readFeatures(json_MalioGnIreng_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioGnIreng_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioGnIreng_13.addFeatures(features_MalioGnIreng_13);
var lyr_MalioGnIreng_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioGnIreng_13, 
                style: style_MalioGnIreng_13,
                popuplayertitle: 'Malio - Gn Ireng',
                interactive: true,
                title: '<img src="styles/legend/MalioGnIreng_13.png" /> Malio - Gn Ireng'
            });
var format_MalioBakalan_14 = new ol.format.GeoJSON();
var features_MalioBakalan_14 = format_MalioBakalan_14.readFeatures(json_MalioBakalan_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioBakalan_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioBakalan_14.addFeatures(features_MalioBakalan_14);
var lyr_MalioBakalan_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioBakalan_14, 
                style: style_MalioBakalan_14,
                popuplayertitle: 'Malio-Bakalan',
                interactive: true,
                title: '<img src="styles/legend/MalioBakalan_14.png" /> Malio-Bakalan'
            });
var format_MalioBreksi_15 = new ol.format.GeoJSON();
var features_MalioBreksi_15 = format_MalioBreksi_15.readFeatures(json_MalioBreksi_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioBreksi_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioBreksi_15.addFeatures(features_MalioBreksi_15);
var lyr_MalioBreksi_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioBreksi_15, 
                style: style_MalioBreksi_15,
                popuplayertitle: 'Malio-Breksi',
                interactive: true,
                title: '<img src="styles/legend/MalioBreksi_15.png" /> Malio-Breksi'
            });
var format_MalioGampingeosen_16 = new ol.format.GeoJSON();
var features_MalioGampingeosen_16 = format_MalioGampingeosen_16.readFeatures(json_MalioGampingeosen_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioGampingeosen_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioGampingeosen_16.addFeatures(features_MalioGampingeosen_16);
var lyr_MalioGampingeosen_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioGampingeosen_16, 
                style: style_MalioGampingeosen_16,
                popuplayertitle: 'Malio-Gamping eosen',
                interactive: true,
                title: '<img src="styles/legend/MalioGampingeosen_16.png" /> Malio-Gamping eosen'
            });
var format_MalioGendangSari_17 = new ol.format.GeoJSON();
var features_MalioGendangSari_17 = format_MalioGendangSari_17.readFeatures(json_MalioGendangSari_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioGendangSari_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioGendangSari_17.addFeatures(features_MalioGendangSari_17);
var lyr_MalioGendangSari_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioGendangSari_17, 
                style: style_MalioGendangSari_17,
                popuplayertitle: 'Malio-Gendang Sari',
                interactive: true,
                title: '<img src="styles/legend/MalioGendangSari_17.png" /> Malio-Gendang Sari'
            });
var format_MalioGnKendil_18 = new ol.format.GeoJSON();
var features_MalioGnKendil_18 = format_MalioGnKendil_18.readFeatures(json_MalioGnKendil_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioGnKendil_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioGnKendil_18.addFeatures(features_MalioGnKendil_18);
var lyr_MalioGnKendil_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioGnKendil_18, 
                style: style_MalioGnKendil_18,
                popuplayertitle: 'Malio-Gn Kendil',
                interactive: true,
                title: '<img src="styles/legend/MalioGnKendil_18.png" /> Malio-Gn Kendil'
            });
var format_MalioGodean_19 = new ol.format.GeoJSON();
var features_MalioGodean_19 = format_MalioGodean_19.readFeatures(json_MalioGodean_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MalioGodean_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MalioGodean_19.addFeatures(features_MalioGodean_19);
var lyr_MalioGodean_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MalioGodean_19, 
                style: style_MalioGodean_19,
                popuplayertitle: 'Malio-Godean',
                interactive: true,
                title: '<img src="styles/legend/MalioGodean_19.png" /> Malio-Godean'
            });
var format_Malioboro_20 = new ol.format.GeoJSON();
var features_Malioboro_20 = format_Malioboro_20.readFeatures(json_Malioboro_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Malioboro_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Malioboro_20.addFeatures(features_Malioboro_20);
var lyr_Malioboro_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Malioboro_20, 
                style: style_Malioboro_20,
                popuplayertitle: 'Malioboro',
                interactive: true,
                title: '<img src="styles/legend/Malioboro_20.png" /> Malioboro'
            });
var format_LokasiGeoheritage_21 = new ol.format.GeoJSON();
var features_LokasiGeoheritage_21 = format_LokasiGeoheritage_21.readFeatures(json_LokasiGeoheritage_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiGeoheritage_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiGeoheritage_21.addFeatures(features_LokasiGeoheritage_21);
var lyr_LokasiGeoheritage_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiGeoheritage_21, 
                style: style_LokasiGeoheritage_21,
                popuplayertitle: 'Lokasi Geoheritage',
                interactive: true,
                title: '<img src="styles/legend/LokasiGeoheritage_21.png" /> Lokasi Geoheritage'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_MalioKaliNgalang_1.setVisible(true);lyr_MalioKiskendo_2.setVisible(true);lyr_MalioKliripan_3.setVisible(true);lyr_MalioLavaBantal_4.setVisible(true);lyr_MalioMangunan_5.setVisible(true);lyr_MalioMengger_6.setVisible(true);lyr_MalioNanggulaneosen_7.setVisible(true);lyr_MalioNgelepen_8.setVisible(true);lyr_MalioNglanggeran_9.setVisible(true);lyr_MalioParangtritis_10.setVisible(true);lyr_MalioTurgo_11.setVisible(true);lyr_MalioWidosari_12.setVisible(true);lyr_MalioGnIreng_13.setVisible(true);lyr_MalioBakalan_14.setVisible(true);lyr_MalioBreksi_15.setVisible(true);lyr_MalioGampingeosen_16.setVisible(true);lyr_MalioGendangSari_17.setVisible(true);lyr_MalioGnKendil_18.setVisible(true);lyr_MalioGodean_19.setVisible(true);lyr_Malioboro_20.setVisible(true);lyr_LokasiGeoheritage_21.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_MalioKaliNgalang_1,lyr_MalioKiskendo_2,lyr_MalioKliripan_3,lyr_MalioLavaBantal_4,lyr_MalioMangunan_5,lyr_MalioMengger_6,lyr_MalioNanggulaneosen_7,lyr_MalioNgelepen_8,lyr_MalioNglanggeran_9,lyr_MalioParangtritis_10,lyr_MalioTurgo_11,lyr_MalioWidosari_12,lyr_MalioGnIreng_13,lyr_MalioBakalan_14,lyr_MalioBreksi_15,lyr_MalioGampingeosen_16,lyr_MalioGendangSari_17,lyr_MalioGnKendil_18,lyr_MalioGodean_19,lyr_Malioboro_20,lyr_LokasiGeoheritage_21];
lyr_MalioKaliNgalang_1.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioKiskendo_2.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioKliripan_3.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioLavaBantal_4.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioMangunan_5.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioMengger_6.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioNanggulaneosen_7.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioNgelepen_8.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioNglanggeran_9.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioParangtritis_10.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioTurgo_11.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioWidosari_12.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioGnIreng_13.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioBakalan_14.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioBreksi_15.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioGampingeosen_16.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioGendangSari_17.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioGnKendil_18.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_MalioGodean_19.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_Malioboro_20.set('fieldAliases', {'Longitude': 'Longitude', 'Latitude': 'Latitude', });
lyr_LokasiGeoheritage_21.set('fieldAliases', {'Lokasi': 'Lokasi', 'Longitude': 'Longitude', 'Latitude': 'Latitude', });
lyr_MalioKaliNgalang_1.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioKiskendo_2.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioKliripan_3.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioLavaBantal_4.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioMangunan_5.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioMengger_6.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioNanggulaneosen_7.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioNgelepen_8.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioNglanggeran_9.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioParangtritis_10.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioTurgo_11.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioWidosari_12.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioGnIreng_13.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioBakalan_14.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioBreksi_15.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioGampingeosen_16.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioGendangSari_17.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioGnKendil_18.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_MalioGodean_19.set('fieldImages', {'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', });
lyr_Malioboro_20.set('fieldImages', {'Longitude': 'TextEdit', 'Latitude': 'TextEdit', });
lyr_LokasiGeoheritage_21.set('fieldImages', {'Lokasi': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', });
lyr_MalioKaliNgalang_1.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioKiskendo_2.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioKliripan_3.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioLavaBantal_4.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioMangunan_5.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioMengger_6.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioNanggulaneosen_7.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioNgelepen_8.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioNglanggeran_9.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioParangtritis_10.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioTurgo_11.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioWidosari_12.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioGnIreng_13.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioBakalan_14.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioBreksi_15.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioGampingeosen_16.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioGendangSari_17.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioGnKendil_18.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_MalioGodean_19.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_Malioboro_20.set('fieldLabels', {'Longitude': 'inline label - always visible', 'Latitude': 'inline label - always visible', });
lyr_LokasiGeoheritage_21.set('fieldLabels', {'Lokasi': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Latitude': 'inline label - always visible', });
lyr_LokasiGeoheritage_21.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});