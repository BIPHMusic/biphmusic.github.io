const scrambledVocabularyTerms = [
  {
    "Term": "VmlydWNkcWdy",
    "Definition": "V3IgZHV3bGZ4b2R3aCBkIHFyd2ggemx3ayBkIHlodWIgdnd1cnFqLCBkZmZocXdoZyBlaGpscXFscWo="
  },
  {
    "Term": "V2hxeHdy",
    "Definition": "V3IgZWggc29kYmhnIGR3IHdraCBpeG9vIG9ocWp3ayByaSB3a2ggaXhvbyB5ZG94aCByaSB3a2ggcXJ3aCwgdnd1aHZ2aGc="
  },
  {
    "Term": "UGR1ZmR3ciA=",
    "Definition": "V3IgZWggc29kYmhnIHZrcnV3IGRxZyB2aHNkdWR3aGcsIGV4dyB6bHdrIGhwc2tkdmx2"
  },
  {
    "Term": "RGZmaHF3IC8gRWhvbyBXcnFo",
    "Definition": "RCBwZHVubHFqIHNvZGZoZyBkZXJ5aCBydSBlaG9yeiBkIHFyd2gga2hkZyB3ciBscWdsZmR3aCBkIG9yeGcgdndkdXc="
  },
  {
    "Term": "VndkZmZkd3I=",
    "Definition": "V3IgZWggc29kYmhnIHZrcnV3IGRxZyB2aHNkdWR3aGcsIG9samt3b2I="
  },
  {
    "Term": "RHV3bGZ4b2R3bHJx",
    "Definition": "V2toIHpkYiBkIHFyd2ggbHYgc29kYmhnIChsLmguIHZwcnJ3a29iLCB2a2R1c29iLCBvbGprd29iLCBod2YuKQ=="
  },
  {
    "Term": "R2xwbHF4aHFncg==",
    "Definition": "RCB5aHViIGp1ZGd4ZG8gZ2hmdWhkdmggbHEgeXJveHBoLCB4dnhkb29iIHJ5aHUgcHhvd2xzb2ggcGhkdnh1aHY="
  },
  {
    "Term": "R2hmdWh2ZmhxZ3I=",
    "Definition": "SnVkZ3hkb29iIGdoZnVoZHZscWogbHEgdnd1aHFqd2s="
  },
  {
    "Term": "SXJ1d2x2dmxwcg==",
    "Definition": "WWh1YiBvcnhn"
  },
  {
    "Term": "SXJ1d2g=",
    "Definition": "T3J4Zw=="
  },
  {
    "Term": "UGhjY3IgU2xkcXI=",
    "Definition": "UHJnaHVkd2hvYiB0eGxodw=="
  },
  {
    "Term": "U2xkcXI=",
    "Definition": "VHhsaHc="
  },
  {
    "Term": "R2JxZHBsZnY=",
    "Definition": "UGR1bmxxanYgbHEgcHh2bGYgemtsZmsgZ2h3aHVwbHFoIGtyeiBvcnhnb2IvdnJpd29iIGx3IGx2IHdyIGVoIHNvZGJoZw=="
  },
  {
    "Term": "VHhkZ3V4c29oIFN4b3Zo",
    "Definition": "V2xwaCB2bGpxZHd4dWggemx3ayBpcnh1IHBkbHEgZWhkd3Y="
  },
  {
    "Term": "R3hzb2ggU3hvdmg=",
    "Definition": "V2xwaCB2bGpxZHd4dWggemx3ayB3enIgcGRscSBlaGR3dg=="
  },
  {
    "Term": "WHNlaGR3",
    "Definition": "V2toIHpoZG5odSB2eGVnbHlsdmxycSh2KSBlaHd6aGhxIHdraCBlaGR3dg=="
  },
  {
    "Term": "VmJxZnJzZHdscnE=",
    "Definition": "UHh2bGYvdWtid2twdiB3a2R3IGRmZmhxdyB3a2ggeHNlaGR3diByaSBkIHNrdWR2aA=="
  },
  {
    "Term": "U3Vodndy",
    "Definition": "WWh1YiBpZHZ3LCAxNDAtMjAwIEVTUA=="
  },
  {
    "Term": "RG9vaGp1cg==",
    "Definition": "SWR2dywgMTIwLTE0MCBFU1A="
  },
  {
    "Term": "RHFnZHF3aA==",
    "Definition": "WmRvbmxxaiB3aHBzciwgNzUtOTAgRVNQ"
  },
  {
    "Term": "RGdkamxy",
    "Definition": "Vm9yem9iLCB6bHdrIGhhc3VodnZscnEsIDYwLTc1IEVTUA=="
  },
  {
    "Term": "VXhlZHdy",
    "Definition": "V3IgZWggc29kYmhnIHpsd2sgaXVoaCB3aHBzcg=="
  },
  {
    "Term": "RCBXaHBzcg==",
    "Definition": "V3IgdWh3eHVxIHdyIHdraCBydWxqbHFkbyB3aHBzciAoZGl3aHUgdWx3L2RmZmhvKQ=="
  },
  {
    "Term": "VWx3ZHVnZHFncg==",
    "Definition": "V3IganVkZ3hkb29iIGdoZnVoZHZoIGxxIHZzaGhn"
  },
  {
    "Term": "RVNQ",
    "Definition": "V2toIHF4cGVodSByaSBlaGR3diBzaHUgcGxxeHdo"
  },
  {
    "Term": "T2hkZ2xxaiBXcnFo",
    "Definition": "VmZkb2ggR2hqdWhoIHlsbMK6LCBhbC11aC1pZA=="
  },
  {
    "Term": "VnhlcGhnbGRxdw==",
    "Definition": "VmZkb2ggR2hqdWhoIHlsLCBvZC1nci1wbA=="
  },
  {
    "Term": "VnhlZ3JwbHFkcXc=",
    "Definition": "VmZkb2ggR2hqdWhoIExZLCBpZC1vZC1ncg=="
  },
  {
    "Term": "UGhnbGRxdw==",
    "Definition": "VmZkb2ggR2hqdWhoIGxsbCwgcGwtdnJvLWFs"
  },
  {
    "Term": "V3JxbGY=",
    "Definition": "VmZkb2ggR2hqdWhoIEwsIGdyLXBsLXZybw=="
  },
  {
    "Term": "RnJwc29oYSBQaHdodQ==",
    "Definition": "VnJwaCBlaGR3diBkdWggZ2x5bHZsZW9oIGViIHd6ciwgdnJwaCBlYiB3a3VoaCAoZHZicHBod3VsZik="
  },
  {
    "Term": "Vmxwc29oIFBod2h1",
    "Definition": "RWhkdyBsdiBnbHlsdmxlb2ggZWIganVyeHN2IHJpIHd6cg=="
  },
  {
    "Term": "UGh3aHU=",
    "Definition": "RHFyd2todSB6ZGIgd3IgdmRiIFdscGggVmxqcWR3eHVo"
  },
  {
    "Term": "UGhkdnh1aA==",
    "Definition": "V2toIHZzZGZoIGVod3poaHEgd3pyIHlodXdsZmRvIGVkdSBvbHFodg=="
  },
  {
    "Term": "VWtid2tw",
    "Definition": "V2toIHpkYiByaSBydWpkcWxjbHFqIHFyd2h2IGViIG9ocWp3aw=="
  },
  {
    "Term": "Vm94dQ==",
    "Definition": "RCBmeHV5aGcgb2xxaCBlaHd6aGhxIHd6ciBnbGlpaHVocXcgc2x3ZmtodiwgbHFnbGZkd2xxaiB3a2R3IHdraGIgdmtyeG9nIGVoIHNvZGJoZyBvaGpkd3I="
  },
  {
    "Term": "VnJvaWhqaA==",
    "Definition": "R3IsIFVoLCBQbCwgaHdmLg=="
  },
  {
    "Term": "Tmhi",
    "Definition": "V2toIHZmZG9oIHh2aGcgbHEgZCBzbGhmaCByaSBweHZsZg=="
  },
  {
    "Term": "RWR2diBGb2hp",
    "Definition": "SSBmb2hpLCB3a2ggdmJwZXJvIHVoc3Vodmhxd2xxaiB3a2ggb3J6aHUgdWhqbHZ3aHU="
  },
  {
    "Term": "V3VoZW9oIEZvaGk=",
    "Definition": "SiBmb2hpLCB3a2ggdmJwZXJvIHVoc3Vodmhxd2xxaiB3a2ggeHNzaHUgdWhqbHZ3aHU="
  },
  {
    "Term": "SHFrZHVwcnFsZg==",
    "Definition": "RHEgZG93aHVxZHdoIHZzaG9vbHFqIHJpIGQgcXJ3aCAobC5oLiBGIy9HZSk="
  },
  {
    "Term": "R3J4ZW9oIElvZHc=",
    "Definition": "T3J6aHV2IGQgcWR3eHVkbyBzbHdmayBlYiB3enIga2RvaSB2d2hzdg=="
  },
  {
    "Term": "SW9kdw==",
    "Definition": "T3J6aHV2IGQgcWR3eHVkbyBzbHdmayBlYiBycWgga2RvaSB2d2hz"
  },
  {
    "Term": "VmtkdXM=",
    "Definition": "VWRsdmh2IGQgcWR3eHVkbyBzbHdmayBlYiBycWgga2RvaSB2d2hz"
  },
  {
    "Term": "U2R1ZG9vaG8gUGxxcnU=",
    "Definition": "RCBwbHFydSB2ZmRvaCB3a2R3IHZrZHVodiB3a2ggdmRwaCB3cnFsZiBkdiB3a2ggcGRtcnUgKEYgcGRtcnUsIEYgcGxxcnUp"
  },
  {
    "Term": "VWhvZHdseWggUGxxcnU=",
    "Definition": "RCBwbHFydSB2ZmRvaCB3a2R3IHh2aHYgd2toIHZkcGggbmhiIHZsanFkd3h1aCBkdiB3a2ggcGRtcnUgKEYgcGRtcnUsIEQgcGxxcnUp"
  },
  {
    "Term": "Rmt1cnBkd2xmIFZmZG9o",
    "Definition": "RCB2ZmRvaCB4d2xvbGNscWogZG9vIDEyIHFyd2h2"
  },
  {
    "Term": "U2hxd2R3cnFsZiBWZmRvaA==",
    "Definition": "RCB2ZmRvaCBycW9iIHh2bHFqIDUgcXJ3aHYsIHBkbXJ1IHJ1IHBscXJ1"
  },
  {
    "Term": "S2R1cHJxbGYgUGxxcnUgVmZkb2g=",
    "Definition": "MSwgMizima0zLCA0LCA1LOKZrTYs4pmuNywgOA=="
  },
  {
    "Term": "UWR3eHVkbyBQbHFydSBWZmRvaA==",
    "Definition": "MSwgMizima0zLCA0LCA1LOKZrTYs4pmtNywgOA=="
  },
  {
    "Term": "T2hqZHdy",
    "Definition": "V3IgZWggc29kYmhnIHZwcnJ3a29iIGRxZyBpb3J6bHFqb2I7IGZycXFoZndoZywgcXIgZXVoZG52IA=="
  },
  {
    "Term": "RnVodmZocWdy",
    "Definition": "SnVkZ3hkb29iIGp1cnpscWogbHEgdnd1aHFqd2s="
  },
  {
    "Term": "UGhjY3IgSXJ1d2g=",
    "Definition": "UHJnaHVkd2hvYiBvcnhn"
  },
  {
    "Term": "V3Vsc29oIFN4b3Zo",
    "Definition": "V2xwaCB2bGpxZHd4dWggemx3ayB3a3VoaCBwZGxxIGVoZHd2"
  },
  {
    "Term": "R3J6cWVoZHc=",
    "Definition": "V2toIGVoamxxcWxxai92d3VycWpodncgc2R1dyByaSB3a2ggZWhkdw=="
  },
  {
    "Term": "UHJnaHVkd3I=",
    "Definition": "RHcgZCBwcmdodWR3aCB2c2hoZywgMTAwLTEyMCBFU1A="
  },
  {
    "Term": "T2R1anIvT2hxd3I=",
    "Definition": "WWh1YiB2b3J6LCA0MC02MCBFU1A="
  },
  {
    "Term": "V2hwc3I=",
    "Definition": "V2toIHZzaGhnIHJpIHB4dmxm"
  },
  {
    "Term": "R3JwbHFkcXc=",
    "Definition": "VmZkb2ggR2hqdWhoIFksIHZyby1hbC11aA=="
  },
  {
    "Term": "RnJwc3J4cWcgUGh3aHU=",
    "Definition": "RWhkdyBsdiBnbHlsdmxlb2ggZWIganVyeHN2IHJpIHdrdWho"
  },
  {
    "Term": "V2xwaCBWbGpxZHd4dWg=",
    "Definition": "RCBwZHVubHFqIHdrZHcgZ2h2ZnVsZWh2IHdraCBxeHBlaHUgcmkgZWhkd3YgbHEgZCBwaGR2eHVoIGRxZyBrcnogd2toYiBkdWggdnhlZ2x5bGdoZw=="
  },
  {
    "Term": "TmhiIFZsanFkd3h1aA==",
    "Definition": "V2toIHZodyByaSB2a2R1c3YgZHFnIGlvZHd2IHprbGZrIGdod2h1cGxxaCB3a2ggbmhi"
  },
  {
    "Term": "VndkaWk=",
    "Definition": "V2toIGlseWggb2xxaHYgYnJ4IHp1bHdoIHB4dmxmIHJx"
  },
  {
    "Term": "UWR3eHVkbw==",
    "Definition": "VWh3eHVxdiBkIHFyd2ggd3IgbHfigJl2IHFkd3h1ZG8gdndkd2gsIGZkcWZob2xxaiBkcWIgZGZmbGdocXdkb3Y="
  },
  {
    "Term": "RGZmbGdocXdkbw==",
    "Definition": "UGR1bmxxanYgbHEgd2toIHB4dmxmIHdrZHcgZG93aHUgd2toIHNsd2ZrIHJpIGQgcXJ3aA=="
  },
  {
    "Term": "Wmtyb2ggV3JxaCBWZmRvaA==",
    "Definition": "RCB2ZmRvaCBmcnBzdWx2aGcgcnFvYiByaSB6a3JvaCB2d2hzdg=="
  },
  {
    "Term": "UGRtcnUgVmZkb2g=",
    "Definition": "MSwgMiwgMywgNCwgNSwgNiwgNywgOA=="
  },
  {
    "Term": "VmZkb2g=",
    "Definition": "V2toIHFyd2h2IHJpIGQgamx5aHEgbmhiLCBkdmZocWdscWogZHFnIGdodmZocWdscWo="
  },
  {
    "Term": "RnJxbXhxZncgUHJ3bHJx",
    "Definition": "VnBycndrIHlybGZoIG9oZGdscWosIHh2eGRvb2IgZWIgdndocw=="
  },
  {
    "Term": "SXJ1d2ggU2xkcXI=",
    "Definition": "RCBnYnFkcGxmIHZ3ZHV3bHFqIHZ3dXJxaiBkcWcgbHBwaGdsZHdob2IganJscWogd3IgdHhsaHc="
  },
  {
    "Term": "U2xkcWx2dmxwcg==",
    "Definition": "WWh1YiB0eGxodw=="
  },
  {
    "Term": "RGZmaG9odWRxZ3I=",
    "Definition": "V3IganVkZ3hkb29iIGxxZnVoZHZoIGxxIHZzaGhn"
  },
  {
    "Term": "VnhzaHV3cnFsZg==",
    "Definition": "VmZkb2ggR2hqdWhoIGxsLCB1aC1pZC1vZA=="
  },
  {
    "Term": "T2hnamh1IE9scWh2",
    "Definition": "VmtydXcgb2xxaHYgenVsd3docSBkZXJ5aCBkcWcgZWhvcnogd2toIHZ3ZGlp"
  },
  {
    "Term": "R3J4ZW9oIFZrZHVz",
    "Definition": "VWRsdmh2IGQgcWR3eHVkbyBzbHdmayBlYiB3enIga2RvaSB2d2hzdg=="
  },
  {
    "Term": "R2x2bXhxZncgUHJ3bHJx",
    "Definition": "WXJsZmggb2hkZ2xxaiBma2R1ZGZ3aHVsY2hnIGViIG9kdWpoIG9oZHN2"
  },
  {
    "Term": "WWx5ZGZo",
    "Definition": "T2x5aG9iIGRxZyBpZHZ3LCAxNTAtMTc1IEVTUA=="
  },
  {
    "Term": "V2xo",
    "Definition": "RCBmeHV5aGcgb2xxaCBlaHd6aGhxIHd6ciBxcndodiByaSB3a2ggdmRwaCBzbHdmaywgZGdnbHFqIHdraGx1IG9ocWp3a3Ygd3JqaHdraHU="
  },
  {
    "Term": "UGhvcmdsZiBQbHFydSBWZmRvaA==",
    "Definition": "MSwgMizima0zLCA0LCA1LOKZrjYs4pmuNywgOCDihpfvuI4g4pmtNyzima02LCA1LCA0LOKZrTMsIDIsIDEg4oaY77iO"
  },
  {
    "Term": "THF3cnFkd2xycQ==",
    "Definition": "V2toIGRmdyByaSBlaGxxaiBscSB3eHFo"
  },
  {
    "Term": "RmRvbyBkcWcgVWh2c3Jxdmg=",
    "Definition": "RCB3aGF3eHVoIGxxIHprbGZrIHJxaCB5cmxmaCBzdWh2aHF3diBkIHNsaGZoIHJpIGQgcGhvcmdiLCBkcWcgZHFyd2todSB1aHZzcnFndg=="
  },
  {
    "Term": "RWR2dnIgRnJxd2xxeHI=",
    "Definition": "V2toIGxxdnd1eHBocXcodikgdWh2c3Jxdmxlb2ggaXJ1IHN1cnlsZ2xxaiBkZmZycHNkcWxwaHF3IGxxIGVkdXJ0eGggcHh2bGY="
  },
  {
    "Term": "SXhqeGg=",
    "Definition": "RCBmcnBzb2hhIGlydXAgcmkgcHh2bGYsIHNyc3hvZHVsY2hnIGxxIHdraCAxNzAwdiB3a2R3IHh2aHYgbHBsd2R3bHloIGZyeHF3aHVzcmxxdw=="
  },
  {
    "Term": "THBsd2R3bHJx",
    "Definition": "V2toIGRmdyByaSBwbHBsZm5scWogcGhvcmdsaHYgbHEgd2toIHZkcGggZnJwc3J2bHdscnE="
  },
  {
    "Term": "R3J4ZW9scWo=",
    "Definition": "U29kYmxxaiB3a2ggdmRwaCBxcndodiBkdiBkcXJ3a2h1IGxxdnd1eHBocXcgKGZkcSBlaCB3dWRxdnNydmhnIHhzL2dyenEgZWIgcmZ3ZHloKQ=="
  },
  {
    "Term": "WmRvbmxxaiBFZHZ2",
    "Definition": "RCBlZHZ2b2xxaCB3a2R3IGR2ZmhxZ3YgZHFnIGdodmZocWd2LCB2ZmRveG9kdW9i"
  },
  {
    "Term": "T2hsd3Byd2xp",
    "Definition": "V2toIHN1ZGZ3bGZoIHJpIGR2dmxqcWxxaiB3a2hwaHYgZHFnIHBob3JnbGh2IHdyIHZzaGZsaWxmIGZrZHVkZndodXY="
  },
  {
    "Term": "VWtid2twbGYgR2xwbHF4d2xycQ==",
    "Definition": "VmtydXdocWxxaiB3a2ggb2hxandrdiByaSBkb28gcXJ3aHYgbHEgZCBza3VkdmggKGdyeGVvbHFqIHdraCB2c2hoZyk="
  },
  {
    "Term": "V2tocGg=",
    "Definition": "V2toIHBkbHEgcGhvcmdsZiB2eGVtaGZ3IHJpIGQgc2xoZmg="
  },
  {
    "Term": "UGhvcmdsZiBVaHd1cmp1ZGdo",
    "Definition": "V3IgaW9scyBkIHBob3JnYiBrcnVsY3Jxd2Rvb2IsIHdyIHNvZGIgbHcgZWRmbnpkdWd2"
  },
  {
    "Term": "UGhvcmdsZiBMcXlodXZscnE=",
    "Definition": "V3IgaW9scyBkIHBob3JnYiB5aHV3bGZkb29iLCB3ciBzb2RiIGx3IHhzdmxnaCBncnpx"
  },
  {
    "Term": "V3JxZG8gVmh0eGhxZmg=",
    "Definition": "RCB2aHR4aHFmaCB3a2R3IHZ3ZGJ2IGxxIHdraCB2ZHBoIG5oYiwgZCBnbGR3cnFsZiB2aHR4aHFmaA=="
  },
  {
    "Term": "Vmh0eGhxZmg=",
    "Definition": "RCB1aHNod2x3bHJxIHJpIGQgcHh2bGZkbyBza3VkdmggZHcgZCBrbGpraHUgcnUgb3J6aHUgc2x3Zmsgc3JscXc="
  },
  {
    "Term": "UnZ3bHFkd3I=",
    "Definition": "RCB1aHNoZHdoZyBweHZsZmRvIHNrdWR2aA=="
  },
  {
    "Term": "RnJwc3J4cWcgTHF3aHV5ZG8=",
    "Definition": "RHEgbHF3aHV5ZG8gd2tkdyBsdiBvZHVqaHUgd2tkcSBkcSByZndkeWg="
  },
  {
    "Term": "RnVydnYgVWtid2tw",
    "Definition": "RHEgcnlodW9kc3NscWogcmkgZ2xpaWh1aHF3IHVrYndrcHYgLyBnbHlsdmxycXYgcmkgd2toIGVoZHc="
  },
  {
    "Term": "UGhvbHZwZHdsZg==",
    "Definition": "V3IgdmxxaiBycWggdmJvb2Rlb2ggemx3ayBwZHFiIHFyd2h2"
  },
  {
    "Term": "UXJxLUdsZHdycWxm",
    "Definition": "RmtydWd2IHJ1IHFyd2h2IHdrZHcgaWRvbyByeHd2bGdoIHJpIHdraCB2ZmRvaA=="
  },
  {
    "Term": "R2xmd2R3bHJx",
    "Definition": "V3IgenVsd2ggZ3J6cSBkIGpseWhxIHBob3JnYiBydSBrZHVwcnFi"
  },
  {
    "Term": "V3VkcXZzcnZo",
    "Definition": "V3IgcHJ5aCBkb28gd2toIHFyd2h2IHJpIGQgdnJxaiB4cyBydSBncnpx"
  },
  {
    "Term": "V2h2dmx3eHVk",
    "Definition": "V2toIHVkcWpoIGxxIHprbGZrIHBydncgcXJ3aHYgcmkgZCB5cmZkbyBzZHV3IGlkb28="
  },
  {
    "Term": "V2hxcnU=",
    "Definition": "V2toIHhzc2h1IHBkb2ggeXJsZmg="
  },
  {
    "Term": "RG93cg==",
    "Definition": "V2toIG9yemh1IGlocGRvaCB5cmxmaA=="
  },
  {
    "Term": "VHhkdXdodw==",
    "Definition": "SXJ4dSBQeHZsZmxkcXYgc2h1aXJ1cGxxaiB3cmpod2todQ=="
  },
  {
    "Term": "V3Vscg==",
    "Definition": "V2t1aGggcHh2bGZsZHF2IHNodWlydXBscWogd3JqaHdraHU="
  },
  {
    "Term": "VnJvcg==",
    "Definition": "RCBzaHVpcnVwZHFmaCBlYiBkIHZscWpvaCBweHZsZmxkcQ=="
  },
  {
    "Term": "S2h3aHVyc2tycWxm",
    "Definition": "RCBweHZsZmRvIHdoYXd4dWggcmkgZCBwaG9yZ2Igd2tkdyBsdiBncnhlb2hnIGV4dyB6bHdrIHZvbGprdyB5ZHVsZHdscnF2"
  },
  {
    "Term": "S3JwcnNrcnFsZg==",
    "Definition": "RCBweHZsZmRvIHdoYXd4dWggZnJxdmx2d2xxaiByaSBkIHBkbHEgcGhvcmdiIGRxZyBrZHVwcnFiIHJpIG9odnZodSBscHNydXdkcWZo"
  },
  {
    "Term": "UHJxcnNrcnFsZg==",
    "Definition": "RCBweHZsZmRvIHdoYXd4dWggZnJxdmx2d2xxaiByaSBkIHZscWpvaCBwaG9yZ2IsIGxpIHB4b3dsc29oIHlybGZodiwgdnhxaiBscSB4cWx2cnE="
  },
  {
    "Term": "U3JvYnNrcnFsZg==",
    "Definition": "RCBweHZsZmRvIHdoYXd4dWggeHZscWogcHhvd2xzb2ggcGhvcmdsaHYsIGhkZmsgemx3ayB2aHBsLWh0eGRvIGxwc3J1d2RxZmg="
  },
  {
    "Term": "RnJxdnJxZHFmaA==",
    "Definition": "V2toIHJzc3J2bHdoIHJpIGdsdnZycWRxZmgsIHNvaGR2ZHF3IHZyeHFndg=="
  },
  {
    "Term": "R2x2dnJxZHFmaA==",
    "Definition": "RCB2cnhxZyByaSBmb2R2a2xxaiBzdXJneGZoZyBlYiBmcnFpb2xmd2xxaiBxcndodg=="
  },
  {
    "Term": "R2h2ZmhxZw==",
    "Definition": "V3IganIgZ3J6cQ=="
  },
  {
    "Term": "RHZmaHFn",
    "Definition": "V3IganIgeHM="
  },
  {
    "Term": "Sm9sdnZkcWdy",
    "Definition": "V3IgdHhsZm5vYiB2b2xnaCBpdXJwIGQgb3J6IHFyd2ggd3IgZCBrbGprIHFyd2gsIHJ1IHlsZmggeWh1dmQ="
  },
  {
    "Term": "UGRodndydnI=",
    "Definition": "V3IgZWggc29kYmhnIHBkbWh2d2xmZG9vYiwgZWIgZGZmaHF3bHFqIGh5aHViIHFyd2ggKGVyeHFmYik="
  },
  {
    "Term": "UnVma2h2d3Vkd2xycQ==",
    "Definition": "V2toIHZob2hmd2xycSByaSBscXZ3dXhwaHF3diB3a2R3IHNvZGIgZCBzZHV3bGZ4b2R1IHNkdXcgKGxxdnd1eHBocXdkd2xycSk="
  },
  {
    "Term": "RGZmcnBzZHFscGhxdw==",
    "Definition": "RCBweHZsZmRvIHNkdXcgcmkgb2h2dmh1IGxwc3J1d2RxZmgsIHBydndvYiB2aHV5bHFqIHdyIGpseWggd2toIGtkdXBycWI="
  },
  {
    "Term": "S2R1cHJxYg==",
    "Definition": "V2toIGpocWh1ZG8gZnJxZmhzdyB3a2R3IGdodmZ1bGVodiB3a2ggemRiIHFyd2h2IHZyeHFnIHdyamh3a2h1"
  },
  {
    "Term": "RnJ4cXdodXBob3JnYg==",
    "Definition": "RCB2aGZycWdkdWIgcGhvcmdiIHdrZHcgZGZmcnBzZHFsaHYgd2toIHBkbHEgcnFo"
  },
  {
    "Term": "RnJxd3J4dQ==",
    "Definition": "V2toIHZrZHNoIHJpIGQgamx5aHEgcGhvcmdiIHJ1IHNrdWR2aA=="
  },
  {
    "Term": "RHFkZnV4dmx2",
    "Definition": "RCBzbGZueHMgcXJ3aCB3a2R3IHZ3ZHV3diBlaGlydWggd2toIGVoamxxcWxxaiByaSBkIHNrdWR2aA=="
  },
  {
    "Term": "UHJ3bHlo",
    "Definition": "RCBweHZsZmRvIGxnaGQsIHNsaGZoIHJpIHBob3JnYiB3a2R3IGx2IGxwc3J1d2RxdyB3ciB3a2ggdnJxaiBkdiBkIHprcm9o"
  },
  {
    "Term": "SXhxZndscnE=",
    "Definition": "V2toIHZzaGZsaWxmIHVyb2ggKG1yZSkgd2tkdyBkIGZrcnVnIHNvZGJ2IA=="
  },
  {
    "Term": "U2h1aWhmdyBSZndkeWg=",
    "Definition": "V3pob3loIGtkb2kgdndoc3YgZWh3emhocSB3a2ggc2x3ZmtodiwgdnNkZmggcmkgOCBxcndodg=="
  },
  {
    "Term": "UGRtcnUgN3dr",
    "Definition": "SG9oeWhxIGtkb2kgdndoc3YgZWh3emhocSB3a2ggc2x3Zmtodiwg4oCcU3h1aCBMcGRqbHFkd2xyceKAnQ=="
  },
  {
    "Term": "UGRtcnUgNndr",
    "Definition": "UWxxaCBrZG9pIHZ3aHN2IGVod3poaHEgd2toIHNsd2ZraHYsIOKAnFFFRizigJ0g4oCcUXJ3IER3IERvb+KAnQ=="
  },
  {
    "Term": "UGxxcnUgNndr",
    "Definition": "SGxqa3cga2RvaSB2d2hzdiBlaHd6aGhxIHdraCBzbHdma2h2LCDigJxVcnBkcWZoLOKAnSDigJxFZGcgVXJwZHFmaOKAnQ=="
  },
  {
    "Term": "V3Vsd3JxaA==",
    "Definition": "VmxhIGtkb2kgdndoc3YgZWh3emhocSB3a2ggc2x3Zmtodiwg4oCcV2toIFZscHN2cnF24oCd"
  },
  {
    "Term": "VWtid2twIFZoZndscnE=",
    "Definition": "V2toIGxxdnd1eHBocXcodikgdWh2c3Jxdmxlb2ggaXJ1IHN1cnlsZ2xxaiBkZmZycHNkcWxwaHF3IGxxIG1kY2MgcHh2bGY="
  },
  {
    "Term": "RnJ4cXdodXNybHF3",
    "Definition": "V2toIGR1dyByaSB6dWx3bHFqIHB4b3dsc29oIHBob3JnbGh2"
  },
  {
    "Term": "VWtid2twbGYgRHhqcGhxd2R3bHJx",
    "Definition": "T2hxandraHFscWogd2toIG9ocWp3a3YgcmkgZG9vIHFyd2h2IGxxIGQgc2t1ZHZoICh2b3J6diB3a2ggdnNoaGcgYTIp"
  },
  {
    "Term": "SXVkanBocXdkd2xycQ==",
    "Definition": "V2RubHFqIHZwZG9vIHNsaGZodiByaSBkIHBob3JnYiBkcWcgeHZscWogbHcgd3IgenVsd2ggcndraHV2"
  },
  {
    "Term": "RmRxcnE=",
    "Definition": "RCBzcm9ic2tycWxmIHdoYXd4dWggZnVoZHdoZyBlYiBzb2RibHFqL3ZscWpscWogd2toIHZkcGggcGhvcmdiIGR3IGdsaWlodWhxdyB3bHBodg=="
  },
  {
    "Term": "VmJvb2RlbGY=",
    "Definition": "V3IgdmxxaiBycWggcXJ3aCBzaHUgdmJvb2Rlb2g="
  },
  {
    "Term": "R2xkd3JxbGY=",
    "Definition": "RmtydWd2IHJ1IHFyd2h2IHdrZHcgaWRvbyB6bHdrbHEgd2toIHZmZG9o"
  },
  {
    "Term": "RWR2dg==",
    "Definition": "V2toIG9yemh1IHBkb2ggeXJsZmg="
  },
  {
    "Term": "VnJzdWRxcg==",
    "Definition": "V2toIHhzc2h1IGlocGRvaCB5cmxmaA=="
  },
  {
    "Term": "V2hhd3h1aA==",
    "Definition": "V2toIHpkYiBscSB6a2xmayBweHZsZmRvIGZycXdocXcgbHYgc3Vodmhxd2hn"
  },
  {
    "Term": "R3hodw==",
    "Definition": "V3pyIHB4dmxmbGRxdiBzaHVpcnVwbHFqIHdyamh3a2h1"
  },
  {
    "Term": "UmZ3ZHdycWxmIFZmZG9o",
    "Definition": "RCB2ZmRvaCB4dmxxaiA4IHFyd2h2LCBnbHBscWx2a2hnIHZmZG9odg=="
  },
  {
    "Term": "U2t1ZHZo",
    "Definition": "RCB2a3J1dyB2aGpwaHF3IHJpIHB4dmxmIHpsd2sgZCBmb2hkdW9iIGdoaWxxaGcgZWhqbHFxbHFqIGRxZyBocWc="
  },
  {
    "Term": "RG9laHV3bCBFZHZ2",
    "Definition": "V2toIHN1ZGZ3bGZoIHJpIGR1c2hqamxkd2xxaiB3a2ggZmtydWd2IHhxZ2h1IHdraCBwZGxxIHBob3JnYg=="
  },
  {
    "Term": "V2xwZXVo",
    "Definition": "V2toIHR4ZG9sd2IgcnUgd3JxaCBmcm9ydSByaSBkIHZyeHFn"
  },
  {
    "Term": "U2h1aWhmdyA1d2s=",
    "Definition": "Vmh5aHEga2RvaSB2d2hzdiBlaHd6aGhxIHdraCBzbHdma2h2LCDigJxWd2R1IFpkdXbigJ0="
  },
  {
    "Term": "U2h1aWhmdyA0d2s=",
    "Definition": "SWx5aCBrZG9pIHZ3aHN2IGVod3poaHEgd2toIHNsd2ZraHYsIOKAnEtodWggZnJwaHYgd2toIGV1bGdoLOKAnSDigJzotbfmnaXigJ0="
  },
  {
    "Term": "UGxxcnUgN3dr",
    "Definition": "V2hxIGtkb2kgdndoc3YgZWh3emhocSB3a2ggc2x3Zmtodiwg4oCcWmxxcWxoIHdraCBTcnJr4oCd"
  },
  {
    "Term": "RGpyamxmIERmZmhxdw==",
    "Definition": "V3Igb2hxandraHEgcnUgdm9samt3b2IgZ2hvZGIgZCBxcndoIHdyIGRnZyBpeHV3a2h1IGhwc2tkdmx2IHdyIGx3"
  },
  {
    "Term": "VWhkbyBWaHR4aHFmaA==",
    "Definition": "RCB2aHR4aHFmaCB3a2R3IG5oaHN2IHdraCBoYWRmdyBscXdodXlkb2xmIHVob2R3bHJxdmtsc3YgbHF3ZGZ3LCB4dnhkb29iIHJ4d3ZsZ2ggcmkgd2toIG5oYg=="
  },
  {
    "Term": "VWhqbHZ3aHU=",
    "Definition": "RCBzZHV3bGZ4b2R1IHNkdXcgcmkgd2toIHVkcWpoIHJpIGQgeXJsZmggcnUgbHF2d3V4cGhxdyAoaC5qLiBrbGprIC8gb3J6KQ=="
  },
  {
    "Term": "THBzdXJ5bHZkd2xycQ==",
    "Definition": "RnJwaCB4cyB6bHdrIHFoeiBwaG9yZ2xodiwgdnJvcnYsIGh3Zi4gcnEgd2toIHZzcnc="
  },
  {
    "Term": "UGRtcnUgM3Vn",
    "Definition": "SXJ4dSBrZG9pIHZ3aHN2IGVod3poaHEgd2toIHNsd2ZraHYsIOKAnFBkdWxy4oCd"
  },
  {
    "Term": "UGxxcnUgM3Vn",
    "Definition": "V2t1aGgga2RvaSB2d2hzdiBlaHd6aGhxIHdraCBzbHdma2h2LCDigJxJeHFodWRvIFBkdWZr4oCd"
  },
  {
    "Term": "UGxxcnUgMnFn",
    "Definition": "UnFoIGtkb2kgdndocyBlaHd6aGhxIHdraCBzbHdma2h2LCDigJxNZHp24oCd"
  },
  {
    "Term": "U2h1aWhmdyBYcWx2cnE=",
    "Definition": "UXIgZ2x2d2RxZmggZWh3emhocSB3a2ggc2x3Zmtodjsgd2toIHZkcGggcXJ3aA=="
  },
  {
    "Term": "S2hwbHJvZA==",
    "Definition": "THEgZCAzLzQgdmhmd2xycSByaSBweHZsZiwgZCB1a2J3a3BsZiBqdXJ4c2xxaiByaSAyLiBTdXJ5bGdodiB1a2J3a3BsZiB3aHF2bHJxLg=="
  },
  {
    "Term": "RHVzaGpqbHI=",
    "Definition": "U29kYmxxaiBkIGZrcnVnIHJxaCBxcndoIGR3IGQgd2xwaCBscXZ3aGRnIHJpIGRvbyBkdyBycWZo"
  },
  {
    "Term": "UGRtcnUgMnFn",
    "Definition": "V3pyIGtkb2kgdndoc3YgZWh3emhocSB3a2ggc2x3Zmtodiwg4oCcR3ItdWjigJ0="
  },
  {
    "Term": "U3VoZ3JwbHFkcXc=",
    "Definition": "RCBrZHVwcnFiIHdrZHcgc3VoZmhnaHYgd2toIFkgZmtydWc="
  },
  {
    "Term": "R2xwbHFsdmtoZyA3",
    "Definition": "MSBwMyBnNSBnNw=="
  },
  {
    "Term": "R3JwbHFkcXcgNw==",
    "Definition": "MSBQMyBTNSBwNyAoZG92ciBmZG9vaGcgcGRtcnUtcGxxcnUp"
  },
  {
    "Term": "UGxxcnUgNw==",
    "Definition": "MSBwMyBTNSBwNyAoZG92ciBmZG9vaGcgcGxxcnUtcGxxcnUp"
  },
  {
    "Term": "Vmh5aHF3ayBGa3J1Zw==",
    "Definition": "RCBma3J1ZyBmcnF3ZGxxbHFqIGQgdXJydywgd2tsdWcsIGlsaXdrLCBkcWcgdmh5aHF3aw=="
  },
  {
    "Term": "VmhmcnFnIExxeWh1dmxycQ==",
    "Definition": "RCBma3J1ZyB6bHdrIHdraCA1d2sgcnEgd2toIGVyd3dycCwgZGVldS4gNjQ="
  },
  {
    "Term": "THF5aHV2bHJx",
    "Definition": "RCB5cmxmbHFqIHJpIGQgZmtydWcgemtodWggd2toIHVycncgbHYgcXJ3IHJxIGVyd3dycA=="
  },
  {
    "Term": "VXJydyBTcnZsd2xycQ==",
    "Definition": "V2toIHVycncgcmkgd2toIGZrcnVnIGx2IHJxIHdraCBlcnd3cnA="
  },
  {
    "Term": "RHhqcGhxd2hnIFd1bGRn",
    "Definition": "MSBQMyBENSwgICgxICAgIDMgICAjNSk="
  },
  {
    "Term": "R2xwbHFsdmtoZyBXdWxkZw==",
    "Definition": "MSBwMyBnNSwgICAoMSDima0zIOKZrTUp"
  },
  {
    "Term": "UGRtcnUgV3VsZGc=",
    "Definition": "MSBQMyBTNSwgICAoMSAgICAzICAgIDUp"
  },
  {
    "Term": "V3VsZGc=",
    "Definition": "RCBma3J1ZyBmcnF3ZGxxbHFqIGQgdXJydywgd2tsdWcsIGRxZyBpbGl3aw=="
  },
  {
    "Term": "S2RvaS1HbHBscWx2a2hnIDc=",
    "Definition": "MSBwMyBnNSBwNw=="
  },
  {
    "Term": "SWx1dncgTHF5aHV2bHJx",
    "Definition": "RCBma3J1ZyB6bHdrIHdraCAzdWcgcnEgd2toIGVyd3dycCwgZGVldS4gNg=="
  },
  {
    "Term": "VXJydw==",
    "Definition": "V2toIHdycWxmICgxKSByaSBkIGpseWhxIGZrcnVn"
  },
  {
    "Term": "UGxxcnUgV3VsZGc=",
    "Definition": "MSBwMyBTNSwgICAoMSDima0zICAgIDUp"
  },
  {
    "Term": "RmtydWc=",
    "Definition": "UHhvd2xzb2ggcXJ3aHYgdnJ4cWdoZyB2bHB4b3dkcWhyeHZvYiwgd3VsZGd2LCBod2Yu"
  },
  {
    "Term": "UGRtcnUgNw==",
    "Definition": "MSBQMyBTNSBQNyAoZG92ciBmZG9vaGcgcGRtcnUtcGRtcnUp"
  },
  {
    "Term": "VWRxamg=",
    "Definition": "V2toIHdyd2RvIHZzZHEgcmkgcXJ3aHYgZCBqbHlocSBscXZ3dXhwaHF3IHJ1IHlybGZoIHdic2ggZmRxIHNvZGIvdmxxag=="
  },
  {
    "Term": "VnNkZmxxag==",
    "Definition": "V2toIGxxd2h1eWRvbGYgZ2x2d2RxZmggZWh3emhocSBkcWIgd3pyIGZycXZoZnh3bHloIHlybGZoIHNkdXd2"
  },
  {
    "Term": "VWh2cm94d2xycQ==",
    "Definition": "V2toIHZzaGZsaWxmIGdsdWhmd2xycSB3a2R3IGRmd2x5aCB3cnFodiB2a3J4b2cgcHJ5aCwga3J6IHdraGIgdWh2cm95aA=="
  },
  {
    "Term": "WXJsZmggT2hkZ2xxag==",
    "Definition": "V2toIGZycWZoc3cgcmkga3J6IGxxZ2x5bGd4ZG8gcXJ3aHYgbHEgZCBzZHV3IHByeWggd3Igd2toIHFoYXcgcXJ3aCAobGdoZG9vYiB2cHJyd2tvYik="
  },
  {
    "Term": "RnVydnZoZyBZcmxmaHY=",
    "Definition": "WmtocSBkcWIgb3J6aHUgeXJsZmgga2R2IGQgcXJ3aCBrbGpraHUgd2tkcSB3a2ggeHNzaHUgeXJsZmgsIHJ1IHlsZmggeWh1dmQ="
  },
  {
    "Term": "WHFodHhkbyA1d2t2",
    "Definition": "V2toIHhxZGZmaHN3ZGVvaCBwcnlocGhxdyByaSBkIGdscGxxbHZraGcgNXdrIGpybHFqIHdyIGQgc2h1aWhmdyBpbGl3aw=="
  },
  {
    "Term": "U2R1ZG9vaG8gNXdrdi84eWh2",
    "Definition": "WmtocSB3enIgeXJsZmh2LCBkcSByZndkeWggcnUgNXdrIGRzZHV3IHByeWggbHEgd2toIHZkcGggZ2x1aGZ3bHJxIGViIHdraCB2ZHBoIGxxd2h1eWRv"
  },
  {
    "Term": "RGZ3bHloIC8gV2hxZ2hxZmIgV3JxaHY=",
    "Definition": "WXJsZmh2IHdrZHcgdmtyeG9nIHVodnJveWggbHEgZmh1d2RscSB6ZGJ2IChsLmguIGxxIGQgWTcgZmtydWcsIHdraCA3d2vihpjvuI4sIDN1ZyDihpfvuI4p"
  },
  {
    "Term": "Unh3aHUgWXJsZmh2",
    "Definition": "RWR2diBkcWcgVnJzdWRxciB5cmxmaHY="
  },
  {
    "Term": "Rm9ydmggWXJsZmxxag==",
    "Definition": "RCB5cmxmbHFqIGxxIHprbGZrIHFobGprZXJ1bHFqIHlybGZodiB4dmggd2toIHFoYXcgZHlkbG9kZW9oIGZrcnVnIHdycWg="
  },
  {
    "Term": "UnNocSBZcmxmbHFq",
    "Definition": "RCB5cmxmbHFqIGxxIHprbGZrIHdraHVoIGR1aCB4cXh2aGcgcXJ3aHYsIHpsZ2ggdnNkZmxxaiBlaHd6aGhxIHNsd2ZraHY="
  },
  {
    "Term": "U2R1dyBadWx3bHFq",
    "Definition": "VWhkb2xjbHFqIGQgamx5aHEga2R1cHJxYiBscSBpcnh1IHlybGZodg=="
  },
  {
    "Term": "Vndkd2xmIFByd2xycQ==",
    "Definition": "RXJ3ayB5cmxmaHYgdWhzaGR3IHdraGx1IHZkcGggcXJ3aCwgcXIgcHJ5aHBocXc="
  },
  {
    "Term": "U2R1ZG9vaG8gUHJ3bHJx",
    "Definition": "V2toIHd6ciB5cmxmaHYgcHJ5aCBscSB3a2ggdmRwaCBnbHVoZndscnEgZWIgd2toIHZkcGggbHF3aHV5ZG8="
  },
  {
    "Term": "RnJxd3VkdWIgUHJ3bHJx",
    "Definition": "V2toIHd6ciB5cmxmaHYgcHJ5aCBscSB3a2ggcnNzcnZsd2ggZ2x1aGZ3bHJxIHJpIHJxaCBkcXJ3a2h1"
  },
  {
    "Term": "UHJ3bHJx",
    "Definition": "V2toIHByeWhwaHF3IHJpIHFyd2h2IGxxIHVob2R3bHJxIHdyIGhkZmsgcndraHU="
  },
  {
    "Term": "UnlodW9kc3NscWogWXJsZmh2",
    "Definition": "WmtocSBkcWIgb3J6aHUgeXJsZmgga2R2IGQgcXJ3aCBrbGpraHUgd2tkcSB3a2ggc3VoeWxyeHZvYiB2eHFqIHFyd2ggcmkgd2toIHhzc2h1IHlybGZoLCDigJwg4oCd"
  },
  {
    "Term": "R2x1aGZ3IDV3a3Y=",
    "Definition": "WmtocSB3a2ggdnJzdWRxciB2bmxzdiB4cy9ncnpxIGRxZyB3a2ggZWR2diBwcnlodiBscSB2bHBsb2R1IHByd2xycSB3ciBkIDV3ayBydSA4eWg="
  },
  {
    "Term": "THFxaHUgWXJsZmh2",
    "Definition": "RG93ciBkcWcgV2hxcnUgeXJsZmh2"
  },
  {
    "Term": "WXJsZmxxag==",
    "Definition": "V2toIHZzZGZscWogcmkgd2toIHFyd2h2IHJpIGQgamx5aHEgZmtydWcgKHJzaHEsIGZvcnZoLCBod2YuKQ=="
  },
  {
    "Term": "UmVvbHR4aCBQcndscnE=",
    "Definition": "UnFoIHlybGZoIHVocGRscXYgd2toIHZkcGggZHFnIHdraCByd2todSBwcnlodiwgbHEgaGx3a2h1IGdsdWhmd2xycQ=="
  },
  {
    "Term": "VmxwbG9kdSBQcndscnE=",
    "Definition": "V2toIHd6ciB5cmxmaHYgcHJ5aCBscSB3a2ggdmRwaCBnbHVoZndscnEsIGV4dyBxcncgZWIgd2toIHZkcGggbHF3aHV5ZG92"
  },
  {
    "Term": "TmhiZXJkdWcgWXJsZmxxag==",
    "Definition": "UnFvYiBycWggcXJ3aCBsdiB4dmhnIGxxIHdraCBlZHZ2LCBkcWcgd2toIHd1aGVvaCBmb2hpIHh2aHYgZm9ydmggeXJsZmxxag=="
  },
  {
    "Term": "RmRnaHF3bGRvIDY0",
    "Definition": "TDY0LCBZLCBM"
  },
  {
    "Term": "RHVzaGpqbGR3bHFqIDY0",
    "Definition": "RCA2NCBscSB6a2xmayB3a2gga2R1cHJxYiB2d2RidiB3a2ggdmRwaCwgZXh3IHdraCBlZHZ2IGZrZHFqaHY="
  },
  {
    "Term": "U2R2dmxxaiA2NA==",
    "Definition": "RCA2NCB3a2R3IGx2IHNkdnZoZyB3a3VyeGprIHdyIGRxcndraHUga2R1cHJxYg=="
  },
  {
    "Term": "U2hnZG8gNjQ=",
    "Definition": "RCA2NCBscSB6a2xmayB3a2ggZWR2diB2d2RidiB3a2ggdmRwaCwgZXh3IHdraCBrZHVwcnFiIGZrZHFqaHY="
  },
  {
    "Term": "RmRnaHFmaA==",
    "Definition": "RCB1aHZ3bHFqIHNybHF3IGR3IHdraCBocWcgcmkgZCBweHZsZmRvIHNrdWR2aA=="
  },
  {
    "Term": "RHh3a2hxd2xmIEZkZ2hxZmg=",
    "Definition": "RCBmZGdocWZoIGl1cnAgd2toIGdycGxxZHF3IChZKSB3ciB3cnFsZiAoTCBydSBsKQ=="
  },
  {
    "Term": "R2hmaHN3bHloIEZkZ2hxZmg=",
    "Definition": "RCBmZGdocWZoIGl1cnAgWSB3ciB5bCAocGRtcnUpIHJ1IFkgd3IgWUwgKHBscXJ1KQ=="
  },
  {
    "Term": "U29kamRvIEZkZ2hxZmg=",
    "Definition": "RCBmZGdocWZoIGl1cnAgd2toIHZ4ZWdycGxxZHF3IChMWSkgd3Igd3JxbGYgKEwp"
  },
  {
    "Term": "S2RvaSBGZGdocWZo",
    "Definition": "RCBmZGdocWZoIHdrZHcgaHFndiBycSB3a2ggZ3JwbHFkcXc="
  },
  {
    "Term": "U2h1aWhmdyBEeHdraHF3bGYgRmRnaHFmaA==",
    "Definition": "RHEgZHh3a2hxd2xmIGZkZ2hxZmggei8gZXJ3ayBma3J1Z3YgbHEgdXJydyBzcnZsd2xycSwgdnJzdWRxciBocWd2IHJxIHdycWxm"
  },
  {
    "Term": "THBzaHVpaGZ3IER4d2tocXdsZiBGZGdocWZo",
    "Definition": "RHEgRHh3a2hxd2xmIGZkZ2hxZmggei8gbHF5aHV2bHJxdiBydSBxcnEtd3JxbGYgbHEgd2toIHZyc3VkcXIgeXJsZmg="
  },
  {
    "Term": "U2t1YmpsZHEgS2RvaSBGZGdocWZo",
    "Definition": "RCBrZG9pIGZkZ2hxZmggd2tkdyBnaHZmaHFndiBpdXJwIGQgbHk2IHdyIGQgWQ=="
  },
  {
    "Term": "UGxxcnUgU29kamRvIEZkZ2hxZmg=",
    "Definition": "RmRnaHFmaCBpdXJwIGQgcGxxcnUgbHkgd3IgcGRtcnUgTCA="
  },
  {
    "Term": "U2xmZHVnYiBXa2x1Zw==",
    "Definition": "RCB1aHZyb3h3bHJxIGR3IHdraCBocWcgcmkgZCBwbHFydSB2cnFqIHdrZHcgaWxxbHZraHYgcnEgZCBwZG1ydSBM"
  },
  {
    "Term": "U2h1bHJn",
    "Definition": "RCB2aHcgcmkgd3pyIHNrdWR2aHYsIHJxaCBocWdscWogbHEgZCBLRiBkcWcgd2toIHZoZnJxZyBocWdscWogbHEgZCBERg=="
  },
  {
    "Term": "U2R1ZG9vaG8gU2h1bHJn",
    "Definition": "RCBzaHVscmcgbHEgemtsZmsgZXJ3ayBza3Vkdmh2IHZ3ZHV3IHpsd2sgd2toIHZkcGggcGR3aHVsZG8="
  },
  {
    "Term": "RnJxd3VkdndscWogU2h1bHJn",
    "Definition": "RCBzaHVscmcgbHEgemtsZmsgZXJ3ayBza3Vkdmh2IHZ3ZHV3IHpsd2sgZ2xpaWh1aHF3IHBkd2h1bGRv"
  },
  {
    "Term": "RmtydWcgV3JxaA==",
    "Definition": "RCBxcndoIHdrZHcgZWhvcnFqdiB3ciB3a2ggZnh1dWhxdyBrZHVwcnFi"
  },
  {
    "Term": "UXJxLUZrcnVnIFdycWg=",
    "Definition": "ZCB3cnFoIGxxIGQgc2R1d2xmeG9kdSBrZHVwcnFiIHdrZHcgZ3JodiBxcncgZWhvcnFqIHdyIHdrZHcgZmtydWc="
  },
  {
    "Term": "UWhsamtlcnUgV3JxaA==",
    "Definition": "ZHEgUUZXIHdrZHcganJodiBscHBoZ2xkd2hvYiBxaGF3IHdyIGQgRlcgZHFnIHVod3h1cXY="
  },
  {
    "Term": "SHZmZHNoIFdycWg=",
    "Definition": "ZHEgUUZXIHdrZHcgdndoc3YgbHEgd2toIHJzc3J2bHdoIGdsdWhmd2xycSByaSBsd3YgZ2h2d2xxZHdscnEgcXJ3aCwgZHFnIHdraHEgdm5sc3Ygd3IgbHc="
  },
  {
    "Term": "U2R2dmxxaiBXcnFo",
    "Definition": "ZHEgUUZXIHdrZHcgZXVsZ2podiB3enIgcXJ3aHYgcmkgZ2xpaWh1bHFqIGtkdXBycWI="
  },
  {
    "Term": "RHF3bGZsc2R3bHJx",
    "Definition": "ZHEgUUZXIHdrZHcgZWhvcnFqdiB3ciB3a2ggdmhmcnFnIGtkdXBycWIgdWR3a2h1IHdrZHEgd2tkdyByaSB3a2ggaWx1dnc="
  },
  {
    "Term": "Vnh2c2hxdmxycQ==",
    "Definition": "ZHEgUUZXIHdrZHcga3JvZ3YgcnlodSBpdXJwIGQgc3VoeWxyeHYga2R1cHJxYiBkcWcgd2tocSB1aHZyb3lodiBncnpx"
  },
  {
    "Term": "VWh3ZHVnZHdscnE=",
    "Definition": "ZHEgUUZXIHdrZHcga3JvZ3YgcnlodSBpdXJwIGQgc3VoeWxyeHYga2R1cHJxYiBkcWcgd2tocSB1aHZyb3lodiB4cw=="
  },
  {
    "Term": "RHNzcmpqbGR3eHVk",
    "Definition": "ZHEgUUZXIHdrZHcgdm5sc3YgZGVyeWggbHd2IGxxd2hxZ2hnIGdodndscWR3bHJxIHFyd2gsIGRxZyB3a2hxIHZ3aHN2IGdyenEgd3IgbHc="
  },
  {
    "Term": "U2hnZG8gU3JscXcgLyBXcnFo",
    "Definition": "ZHEgUUZXIHdrZHcga3JvZ3YgeHFnaHVxaGR3ayBydSBkZXJ5aCB2aHlodWRvIGdsaWlodWhxdyBrZHVwcnFsaHY="
  },
  {
    "Term": "RGZmaHF3aGcgKFFGVyk=",
    "Definition": "RCBxcnEgZmtydWcgd3JxaCB3a2R3IGlkb292IHJxIHdraCB2d3VycWogZWhkdyByaSBkIHBoZHZ4dWg="
  },
  {
    "Term": "RmtkcWpscWogV3JxaHY=",
    "Definition": "RG92ciBmZG9vaGcg4oCccWhsamtlcnUganVyeHPigJ0gcnUg4oCcZmRwZWxkd2TigJ0gd3pyIHFyd2h2IHJxIGhsd2todSB2bGdoIHJpIHdraCBpcm9vcnpscWogRlc="
  },
  {
    "Term": "VmJxZnJzaA==",
    "Definition": "RCB2YnZ3aHBkd2xmIHVrYndrcGxmIGRxd2xmbHNkd2xycSByaSB3a2ggaXJvb3J6bHFqIGtkdXBycWI="
  },
  {
    "Term": "UnVxZHBocXdkd2xycQ==",
    "Definition": "UXJ3aHYgZGdnaGcgd3Igamx5aCBwcnVoIGxxd2h1aHZ3IHdyIGQgcGhvcmdiICh4dnhkb29iIGR1aCBxcnEtZmtydWcgd3JxaHYp"
  },
  {
    "Term": "U3VoZ3JwbHFkcXc=",
    "Definition": "RCBmZHdoanJ1YiByaSBma3J1ZyB6a3J2aCBpeHFmd2xycSBsdiB3ciBzdWhmaGdoIGQgWSBma3J1Zw=="
  }
];
