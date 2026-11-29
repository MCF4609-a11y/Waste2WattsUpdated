BIOLOOP ENERGY — STATIC SITE SOURCE
==================================

This folder is the deployment root. It contains six static HTML pages, local CSS and JavaScript, the supplied interactive CAD model data, model renders, and source CAD exports.

PAGES
-----
index.html         Home
about.html         About BioLoop Energy
technology.html    Five-stage conversion process
waste2watts.html   Product overview and interactive CAD explorer
research.html      Technical basis, editable illustrative calculation, limitations
contact.html       Validated browser form (no message delivery backend)

LOCAL PREVIEW
-------------
Serve this folder with a local static HTTP server and open its root URL. The viewer uses bundled Three.js and local model data. Opening the HTML files directly with file:// may be restricted by browser security settings.

CLOUDFLARE PAGES DIRECT UPLOAD
------------------------------
1. In the Cloudflare dashboard, open Workers & Pages and choose Create application > Pages > Direct Upload.
2. Create a Pages project, then upload the ZIP artifact or the unzipped contents of this folder.
3. Keep index.html at the uploaded root. The site has no build command and does not require GitHub.

The included Direct Upload ZIP contains this folder's deployment files at its archive root. Cloudflare's dashboard drag-and-drop accepts a ZIP or a single folder. For Wrangler CLI deployment, use the unzipped site folder; Wrangler expects a folder of assets rather than a ZIP.

CAD / ENGINEERING NOTES
-----------------------
assets/cad/Waste2Watts_Assembly.step is the supplied STEP assembly. It is a neutral CAD exchange file; this project does not include a native parametric feature tree or claim that the STEP is parametric.

The OBJ/MTL and STL files are supplied visualization/mesh exports. waste2watts-cad-data.js is the supplied browser geometry dataset used by the interactive viewer. The viewer records an assembly envelope of 8,100 x 2,200 x 3,140 mm from that dataset and exposes 48 named parts grouped into nine model categories. Treat the envelope as model-derived pending validation against the primary CAD source.

No process capacity, pressure, gas yield, output rating, efficiency, installation dimension, material suitability, or code-compliance claim is made here. Names in the CAD model identify geometry and do not independently verify engineering duty.

RESEARCH & CONTACT
------------------
The research page links the EPA / EBMUD food-waste digestion report, EPA AgSTAR operator guide and risk checklist, and EPA WARM v16 documentation. It also links to the working Waste2Watts calculator at https://waste2watts-engineer-q2gr.bolt.host/. The illustrative calculation on this page uses editable assumptions and is not a measured result or forecast.

The contact form performs browser validation and displays a clear notice that it does not send or store messages. A delivery service must be connected before inquiries can be received. Contact details shown as placeholders must be confirmed by BioLoop Energy before publication.

THIRD-PARTY RUNTIME
-------------------
Three.js and OrbitControls are included locally from the supplied previous site so the viewer does not depend on a CDN. The research links require an internet connection. No other runtime service is required.

VISUALIZATION NOTE
------------------
The homepage and Waste2Watts product header use assets/images/bioloop-pilot-plant-concept.png as cinematic concept artwork. It is illustrative and is not a fabrication rendering. The interactive viewer below it uses the supplied CAD-derived geometry unchanged; its studio lighting and crease-aware surface normals affect presentation only; the viewer preserves the source CAD palette without saturation adjustments. The supplied mesh remains a concept visualization, not a verified manufacturing model.
