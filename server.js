// IIUC Two Strangers - zero-dependency server. Run: node server.js
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const PUB = __dirname;
const INDEX = Buffer.from('PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij4KPG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xIj4KPHRpdGxlPklJVUMgVHdvIFN0cmFuZ2VyczwvdGl0bGU+CjxtZXRhIG5hbWU9ImNsYXVkZTpzZWFyY2giIGNvbnRlbnQ9IkFub255bW91cyB0d28tcGVyc29uIGNoYXQgZm9yIElJVUMgc3R1ZGVudHMuIFBpY2sgYSBuaWNrbmFtZSwgZ2V0IHBhaXJlZCB3aXRoIGEgcmFuZG9tIHN0cmFuZ2VyLCByZXBseSB0byBtZXNzYWdlcyBhbmQgcmVhY3QuIE5vIGxvZ2luLiBHcmVlbiBjYW1wdXMgdGhlbWUgd2l0aCBhbiBhcmNoLWZyYW1lZCBwaG90by4iPgo8bGluayByZWw9Imljb24iIGhyZWY9Ii9sb2dvIj4KPGxpbmsgcmVsPSJwcmVjb25uZWN0IiBocmVmPSJodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tIj4KPGxpbmsgaHJlZj0iaHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1Ccmljb2xhZ2UrR3JvdGVzcXVlOndnaHRANDAwOzYwMDs4MDAmZmFtaWx5PUhpbmQrU2lsaWd1cmk6d2dodEA0MDA7NTAwOzYwMCZkaXNwbGF5PXN3YXAiIHJlbD0ic3R5bGVzaGVldCI+CjxzdHlsZT4KOnJvb3R7LS1mb3Jlc3Q6IzEyNTAzQTstLWRlZXA6IzBBMkUyMjstLWxlYWY6IzJFOEI1RTstLW1pbnQ6I0U0RjFFQTstLWdvbGQ6I0UzQTkyQjstLWNoYWxrOiNGRkZGRkY7LS1pbms6IzE0MjYxRjstLWVycjojQjMyNjFFOwogIC0tZm9udDonQnJpY29sYWdlIEdyb3Rlc3F1ZScsJ0hpbmQgU2lsaWd1cmknLHN5c3RlbS11aSxzYW5zLXNlcmlmfQoqe2JveC1zaXppbmc6Ym9yZGVyLWJveDttYXJnaW46MH0KaHRtbCxib2R5e2hlaWdodDoxMDAlfQpib2R5e2ZvbnQtZmFtaWx5OnZhcigtLWZvbnQpO2JhY2tncm91bmQ6dmFyKC0tZGVlcCk7Y29sb3I6dmFyKC0taW5rKX0KYnV0dG9ue2ZvbnQ6aW5oZXJpdDtjdXJzb3I6cG9pbnRlcn0KOmZvY3VzLXZpc2libGV7b3V0bGluZTozcHggc29saWQgdmFyKC0tZ29sZCk7b3V0bGluZS1vZmZzZXQ6MnB4fQouaGlkZGVue2Rpc3BsYXk6bm9uZSFpbXBvcnRhbnR9CgovKiBMYW5kaW5nICovCiNsYW5kaW5ne21pbi1oZWlnaHQ6MTAwJTtkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmciAxZnI7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo0OHB4O3BhZGRpbmc6NDhweCBtaW4oOHZ3LDk2cHgpOwogIGJhY2tncm91bmQ6cmFkaWFsLWdyYWRpZW50KGVsbGlwc2UgYXQgMjAlIDAlLCMxQjZCNEQgMCUsdmFyKC0tZGVlcCkgNjAlKX0KLmFyY2h7YXNwZWN0LXJhdGlvOjMvNDttYXgtaGVpZ2h0Ojc4dmg7anVzdGlmeS1zZWxmOmNlbnRlcjt3aWR0aDptaW4oMTAwJSw0NDBweCk7Ym9yZGVyLXJhZGl1czo5OTlweCA5OTlweCAxOHB4IDE4cHg7CiAgYm9yZGVyOjZweCBzb2xpZCB2YXIoLS1nb2xkKTtwYWRkaW5nOjEwcHg7YmFja2dyb3VuZDp0cmFuc3BhcmVudH0KLmFyY2ggLnBob3Rve3dpZHRoOjEwMCU7aGVpZ2h0OjEwMCU7Ym9yZGVyLXJhZGl1czo5OTlweCA5OTlweCA4cHggOHB4OwogIGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZyxyZ2JhKDEwLDQ2LDM0LC4xKSxyZ2JhKDEwLDQ2LDM0LC43NSkpLHVybCgnL2NhbXB1cycpIGNlbnRlci9jb3ZlciwKICBsaW5lYXItZ3JhZGllbnQoMTYwZGVnLCMyRThCNUUsIzBBMkUyMik7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmZsZXgtZW5kO3BhZGRpbmc6MjhweDtjb2xvcjojZmZmO2ZvbnQtc2l6ZToxNXB4O2xpbmUtaGVpZ2h0OjEuNH0KLmludHJve2NvbG9yOiNFQUY1RUY7bWF4LXdpZHRoOjQ2MHB4fQoubG9nb3t3aWR0aDo3NnB4O2hlaWdodDo3NnB4O29iamVjdC1maXQ6Y29udGFpbjtkaXNwbGF5OmJsb2NrO21hcmdpbi1ib3R0b206MThweH0KLmhsb2dve3dpZHRoOjQwcHg7aGVpZ2h0OjQwcHg7b2JqZWN0LWZpdDpjb250YWlufQouaW50cm8gaDF7Zm9udC1zaXplOmNsYW1wKDQwcHgsNnZ3LDY4cHgpO2xpbmUtaGVpZ2h0OjE7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi0uMDJlbX0KLmludHJvIHB7bWFyZ2luOjE4cHggMCAyOHB4O2ZvbnQtc2l6ZToxOHB4O2xpbmUtaGVpZ2h0OjEuNTU7Y29sb3I6I0JGRENDRn0KLmZpZWxke2Rpc3BsYXk6ZmxleDtnYXA6MTBweDtmbGV4LXdyYXA6d3JhcH0KLmZpZWxkIGlucHV0e2ZsZXg6MSAxIDIwMHB4O3BhZGRpbmc6MTRweCAxNnB4O2ZvbnQ6aW5oZXJpdDtmb250LXNpemU6MTdweDtib3JkZXItcmFkaXVzOjEycHg7Ym9yZGVyOjJweCBzb2xpZCB0cmFuc3BhcmVudDtiYWNrZ3JvdW5kOiNmZmY7Y29sb3I6dmFyKC0taW5rKX0KLmJ0bntwYWRkaW5nOjE0cHggMjJweDtib3JkZXI6MDtib3JkZXItcmFkaXVzOjEycHg7YmFja2dyb3VuZDp2YXIoLS1nb2xkKTtjb2xvcjojMkExRDAwO2ZvbnQtd2VpZ2h0OjYwMDtmb250LXNpemU6MTdweH0KLmJ0bjpob3ZlcntmaWx0ZXI6YnJpZ2h0bmVzcygxLjA3KX0KI2pvaW5FcnJ7Y29sb3I6I0ZGQjRBQjttYXJnaW4tdG9wOjEycHg7bWluLWhlaWdodDoyMnB4fQoucnVsZXN7bWFyZ2luLXRvcDoyNnB4O2ZvbnQtc2l6ZToxNHB4O2NvbG9yOiM4RkI4QTU7bGluZS1oZWlnaHQ6MS42fQoKLyogQ2hhdCAqLwojY2hhdHtoZWlnaHQ6MTAwJTtkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO21heC13aWR0aDo4NjBweDttYXJnaW46MCBhdXRvO2JhY2tncm91bmQ6dmFyKC0tbWludCl9CmhlYWRlcntkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMnB4O3BhZGRpbmc6MTRweCAxOHB4O2JhY2tncm91bmQ6dmFyKC0tZm9yZXN0KTtjb2xvcjojZmZmfQpoZWFkZXIgLmRvdHt3aWR0aDoxMHB4O2hlaWdodDoxMHB4O2JvcmRlci1yYWRpdXM6NTAlO2JhY2tncm91bmQ6dmFyKC0tZ29sZCl9CmhlYWRlciAuZG90Lm9ue2JhY2tncm91bmQ6IzZFRTdBOH0KaGVhZGVyIC53aG97ZmxleDoxO21pbi13aWR0aDowfQpoZWFkZXIgLndobyBie2Rpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjE3cHh9CmhlYWRlciAud2hvIHNwYW57Zm9udC1zaXplOjEzcHg7Y29sb3I6I0JGRENDRn0KaGVhZGVyIGJ1dHRvbntiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JvcmRlcjoycHggc29saWQgI2ZmZmZmZjU1O2NvbG9yOiNmZmY7Ym9yZGVyLXJhZGl1czoxMHB4O3BhZGRpbmc6OHB4IDEycHg7Zm9udC1zaXplOjE0cHh9CmhlYWRlciBidXR0b246aG92ZXJ7YmFja2dyb3VuZDojZmZmZmZmMWZ9CiNsb2d7ZmxleDoxO292ZXJmbG93LXk6YXV0bztwYWRkaW5nOjE4cHg7ZGlzcGxheTpmbGV4O2ZsZXgtZGlyZWN0aW9uOmNvbHVtbjtnYXA6MTBweH0KLnN5c3thbGlnbi1zZWxmOmNlbnRlcjtmb250LXNpemU6MTNweDtjb2xvcjojNEI2QjVEO2JhY2tncm91bmQ6I0NGRTREODtwYWRkaW5nOjZweCAxNHB4O2JvcmRlci1yYWRpdXM6OTlweDt0ZXh0LWFsaWduOmNlbnRlcn0KLnJvd3tkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO21heC13aWR0aDo3OCV9Ci5yb3cubWluZXthbGlnbi1zZWxmOmZsZXgtZW5kO2FsaWduLWl0ZW1zOmZsZXgtZW5kfQoucm93LnRoZWlyc3thbGlnbi1zZWxmOmZsZXgtc3RhcnR9Ci5uaWNre2ZvbnQtc2l6ZToxMnB4O2NvbG9yOiM0QjZCNUQ7bWFyZ2luOjAgNnB4IDJweH0KLmJ1YmJsZXtwYWRkaW5nOjEwcHggMTRweDtib3JkZXItcmFkaXVzOjE4cHg7bGluZS1oZWlnaHQ6MS40NTtmb250LXNpemU6MTZweDt3aGl0ZS1zcGFjZTpwcmUtd3JhcDt3b3JkLWJyZWFrOmJyZWFrLXdvcmQ7YmFja2dyb3VuZDojZmZmO2JveC1zaGFkb3c6MCAxcHggMCAjMDAwMX0KLm1pbmUgLmJ1YmJsZXtiYWNrZ3JvdW5kOnZhcigtLWZvcmVzdCk7Y29sb3I6I2ZmZjtib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czo0cHh9Ci50aGVpcnMgLmJ1YmJsZXtib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOjRweH0KLnF1b3Rle2JvcmRlci1sZWZ0OjNweCBzb2xpZCB2YXIoLS1nb2xkKTtwYWRkaW5nOjJweCA4cHg7bWFyZ2luLWJvdHRvbTo2cHg7Zm9udC1zaXplOjEzcHg7b3BhY2l0eTouODU7Y3Vyc29yOnBvaW50ZXI7d2hpdGUtc3BhY2U6bm9ybWFsfQoucXVvdGUgYntkaXNwbGF5OmJsb2NrO2ZvbnQtc2l6ZToxMnB4fQoudG9vbHN7ZGlzcGxheTpmbGV4O2dhcDo0cHg7bWFyZ2luLXRvcDozcHg7cG9zaXRpb246cmVsYXRpdmV9CkBtZWRpYSAoaG92ZXI6aG92ZXIpey50b29sc3tvcGFjaXR5OjA7dHJhbnNpdGlvbjpvcGFjaXR5IC4xNXN9LnJvdzpob3ZlciAudG9vbHMsLnRvb2xzOmZvY3VzLXdpdGhpbntvcGFjaXR5OjF9fQoudG9vbHMgYnV0dG9ue2JhY2tncm91bmQ6I2ZmZjtib3JkZXI6MXB4IHNvbGlkICMwMDAyO2JvcmRlci1yYWRpdXM6OTlweDtwYWRkaW5nOjJweCA5cHg7Zm9udC1zaXplOjEzcHg7Y29sb3I6dmFyKC0taW5rKX0KLnBpY2tlcntwb3NpdGlvbjphYnNvbHV0ZTtib3R0b206MzBweDtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLXJhZGl1czo5OXB4O3BhZGRpbmc6NHB4IDhweDtkaXNwbGF5OmZsZXg7Z2FwOjJweDtib3gtc2hhZG93OjAgNHB4IDE2cHggIzAwMDM7ei1pbmRleDo1fQoubWluZSAucGlja2Vye3JpZ2h0OjB9Ci5waWNrZXIgYnV0dG9ue2JvcmRlcjowO2JhY2tncm91bmQ6bm9uZTtmb250LXNpemU6MjJweDtwYWRkaW5nOjJweCA1cHg7Ym9yZGVyLXJhZGl1czo4cHh9Ci5waWNrZXIgYnV0dG9uOmhvdmVye2JhY2tncm91bmQ6dmFyKC0tbWludCl9Ci5jaGlwc3tkaXNwbGF5OmZsZXg7Z2FwOjRweDttYXJnaW4tdG9wOjRweDtmbGV4LXdyYXA6d3JhcH0KLmNoaXB7Ym9yZGVyOjFweCBzb2xpZCAjMDAwMjtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLXJhZGl1czo5OXB4O3BhZGRpbmc6MXB4IDhweDtmb250LXNpemU6MTRweH0KLmNoaXAubWV7YmFja2dyb3VuZDojRkZGMUNDO2JvcmRlci1jb2xvcjp2YXIoLS1nb2xkKX0KLmZsYXNoIC5idWJibGV7b3V0bGluZTozcHggc29saWQgdmFyKC0tZ29sZCl9CiNjb21wb3NlcntwYWRkaW5nOjEycHggMTRweDtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLXRvcDoxcHggc29saWQgIzAwMDF9CiNyZXBseUJhcntkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo4cHg7YmFja2dyb3VuZDp2YXIoLS1taW50KTtib3JkZXItbGVmdDo0cHggc29saWQgdmFyKC0tZ29sZCk7cGFkZGluZzo2cHggMTBweDtib3JkZXItcmFkaXVzOjhweDttYXJnaW4tYm90dG9tOjhweDtmb250LXNpemU6MTNweH0KI3JlcGx5QmFyIHNwYW57ZmxleDoxO292ZXJmbG93OmhpZGRlbjt0ZXh0LW92ZXJmbG93OmVsbGlwc2lzO3doaXRlLXNwYWNlOm5vd3JhcH0KI3JlcGx5QmFyIGJ1dHRvbntib3JkZXI6MDtiYWNrZ3JvdW5kOm5vbmU7Zm9udC1zaXplOjE2cHh9CiNzZW5kRXJye2NvbG9yOnZhcigtLWVycik7Zm9udC1zaXplOjE0cHg7bWFyZ2luLWJvdHRvbTo2cHg7Zm9udC13ZWlnaHQ6NTAwfQouaW5we2Rpc3BsYXk6ZmxleDtnYXA6OHB4fQp0ZXh0YXJlYXtmbGV4OjE7cmVzaXplOm5vbmU7Zm9udDppbmhlcml0O2ZvbnQtc2l6ZToxNnB4O3BhZGRpbmc6MTFweCAxNHB4O2JvcmRlci1yYWRpdXM6MTRweDtib3JkZXI6MnB4IHNvbGlkICNDRkU0RDg7bWF4LWhlaWdodDoxMjBweDtiYWNrZ3JvdW5kOiNmZmY7Y29sb3I6dmFyKC0taW5rKX0KdGV4dGFyZWE6ZGlzYWJsZWR7YmFja2dyb3VuZDojRUVGM0YwfQouaW5wIC5idG57YmFja2dyb3VuZDp2YXIoLS1mb3Jlc3QpO2NvbG9yOiNmZmY7cGFkZGluZzowIDIwcHh9Ci5pbnAgLmJ0bjpkaXNhYmxlZHtvcGFjaXR5Oi41O2N1cnNvcjpub3QtYWxsb3dlZH0KCkBtZWRpYSAobWF4LXdpZHRoOjc2MHB4KXsKICAjbGFuZGluZ3tncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyO3BhZGRpbmc6MjhweCAyMnB4O2dhcDoyOHB4fQogIC5hcmNoe21heC1oZWlnaHQ6NDZ2aDtvcmRlcjotMX0KICAucm93e21heC13aWR0aDo5MCV9Cn0KQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7Knt0cmFuc2l0aW9uOm5vbmUhaW1wb3J0YW50O3Njcm9sbC1iZWhhdmlvcjphdXRvIWltcG9ydGFudH19Cjwvc3R5bGU+CjwvaGVhZD4KPGJvZHk+Cgo8c2VjdGlvbiBpZD0ibGFuZGluZyI+CiAgPGRpdiBjbGFzcz0iYXJjaCI+PGRpdiBjbGFzcz0icGhvdG8iPjxzcGFuPkludGVybmF0aW9uYWwgSXNsYW1pYyBVbml2ZXJzaXR5IENoaXR0YWdvbmc8L3NwYW4+PC9kaXY+PC9kaXY+CiAgPGRpdiBjbGFzcz0iaW50cm8iPgogICAgPGltZyBjbGFzcz0ibG9nbyIgc3JjPSIvbG9nbyIgYWx0PSJJSVVDIFR3byBTdHJhbmdlcnMgbG9nbyI+CiAgICA8aDE+SUlVQyBUd28gU3RyYW5nZXJzPC9oMT4KICAgIDxwPlBpY2sgYSBuaWNrbmFtZSBhbmQgdGFsayB0byBhbm90aGVyIElJVUMgc3R1ZGVudC4gTm8gYWNjb3VudCwgbm8gbmFtZXMsIG5vIGhpc3RvcnkuPC9wPgogICAgPGRpdiBjbGFzcz0iZmllbGQiPgogICAgICA8aW5wdXQgaWQ9Im5pY2siIG1heGxlbmd0aD0iMjAiIHBsYWNlaG9sZGVyPSJZb3VyIG5pY2tuYW1lIiBhdXRvY29tcGxldGU9Im9mZiIgYXJpYS1sYWJlbD0iTmlja25hbWUiPgogICAgICA8YnV0dG9uIGNsYXNzPSJidG4iIGlkPSJzdGFydCI+RmluZCBhIHN0cmFuZ2VyPC9idXR0b24+CiAgICA8L2Rpdj4KICAgIDxkaXYgaWQ9ImpvaW5FcnIiIHJvbGU9ImFsZXJ0Ij48L2Rpdj4KICAgIDxkaXYgY2xhc3M9InJ1bGVzIj5FbWFpbHMsIHBob25lIG51bWJlcnMgYW5kIGluYXBwcm9wcmlhdGUgd29yZHMgYXJlIGJsb2NrZWQsIGFuZCB0aGUgbWVzc2FnZSB3aWxsIG5vdCBiZSBzZW50LiBDaGF0cyBkaXNhcHBlYXIgd2hlbiBlaXRoZXIgb2YgeW91IGxlYXZlcy48L2Rpdj4KICA8L2Rpdj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gaWQ9ImNoYXQiIGNsYXNzPSJoaWRkZW4iPgogIDxoZWFkZXI+CiAgICA8aW1nIGNsYXNzPSJobG9nbyIgc3JjPSIvbG9nbyIgYWx0PSIiPgogICAgPHNwYW4gY2xhc3M9ImRvdCIgaWQ9ImRvdCI+PC9zcGFuPgogICAgPGRpdiBjbGFzcz0id2hvIj48YiBpZD0id2hvTmFtZSI+TG9va2luZyBmb3IgYSBzdHJhbmdlcuKApjwvYj48c3BhbiBpZD0id2hvU3ViIj5Zb3UgYXJlIDxzcGFuIGlkPSJtZU5pY2siPjwvc3Bhbj48L3NwYW4+PC9kaXY+CiAgICA8YnV0dG9uIGlkPSJuZXh0Ij5OZXh0IHN0cmFuZ2VyPC9idXR0b24+CiAgPC9oZWFkZXI+CiAgPGRpdiBpZD0ibG9nIiBhcmlhLWxpdmU9InBvbGl0ZSI+PC9kaXY+CiAgPGRpdiBpZD0iY29tcG9zZXIiPgogICAgPGRpdiBpZD0icmVwbHlCYXIiIGNsYXNzPSJoaWRkZW4iPjxzcGFuIGlkPSJyZXBseVR4dCI+PC9zcGFuPjxidXR0b24gaWQ9InJlcGx5WCIgYXJpYS1sYWJlbD0iQ2FuY2VsIHJlcGx5Ij7inJU8L2J1dHRvbj48L2Rpdj4KICAgIDxkaXYgaWQ9InNlbmRFcnIiIHJvbGU9ImFsZXJ0Ij48L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImlucCI+CiAgICAgIDx0ZXh0YXJlYSBpZD0idGV4dCIgcm93cz0iMSIgbWF4bGVuZ3RoPSI1MDAiIHBsYWNlaG9sZGVyPSJXcml0ZSBhIG1lc3NhZ2XigKYiIGRpc2FibGVkPjwvdGV4dGFyZWE+CiAgICAgIDxidXR0b24gY2xhc3M9ImJ0biIgaWQ9InNlbmQiIGRpc2FibGVkPlNlbmQ8L2J1dHRvbj4KICAgIDwvZGl2PgogIDwvZGl2Pgo8L3NlY3Rpb24+Cgo8c2NyaXB0Pgpjb25zdCAkID0gaWQgPT4gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpOwpjb25zdCBFTU9KSSA9IFsn4p2k77iPJywn8J+YgicsJ/CfkY0nLCfwn5iuJywn8J+YoiddOwpsZXQgbWUgPSBudWxsLCBlcyA9IG51bGwsIHJlcGx5VG8gPSBudWxsLCBjb25uZWN0ZWQgPSBmYWxzZTsKY29uc3QgbXNncyA9IG5ldyBNYXAoKTsKCmNvbnN0IHBvc3QgPSAodXJsLCBkYXRhKSA9PiBmZXRjaCh1cmwsIHttZXRob2Q6J1BPU1QnLCBoZWFkZXJzOnsnQ29udGVudC1UeXBlJzonYXBwbGljYXRpb24vanNvbid9LCBib2R5OkpTT04uc3RyaW5naWZ5KHtpZDogbWUgJiYgbWUuaWQsIC4uLmRhdGF9KX0pCiAgLnRoZW4oYXN5bmMgciA9PiB7IGNvbnN0IGogPSBhd2FpdCByLmpzb24oKTsgaWYgKCFyLm9rKSB0aHJvdyBuZXcgRXJyb3Ioai5lcnJvciB8fCAnU29tZXRoaW5nIHdlbnQgd3JvbmcuJyk7IHJldHVybiBqOyB9KTsKCi8qIC0tLS0gam9pbiAtLS0tICovCmFzeW5jIGZ1bmN0aW9uIGpvaW4oKXsKICAkKCdqb2luRXJyJykudGV4dENvbnRlbnQgPSAnJzsKICB0cnkgewogICAgbWUgPSBhd2FpdCBwb3N0KCcvYXBpL2pvaW4nLCB7bmljazogJCgnbmljaycpLnZhbHVlfSk7CiAgfSBjYXRjaChlKXsgJCgnam9pbkVycicpLnRleHRDb250ZW50ID0gZS5tZXNzYWdlOyByZXR1cm47IH0KICAkKCdsYW5kaW5nJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7ICQoJ2NoYXQnKS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTsKICAkKCdtZU5pY2snKS50ZXh0Q29udGVudCA9IG1lLm5pY2s7CiAgZXMgPSBuZXcgRXZlbnRTb3VyY2UoJy9ldmVudHM/aWQ9JyArIG1lLmlkKTsKICBlcy5vbm1lc3NhZ2UgPSBldiA9PiBoYW5kbGUoSlNPTi5wYXJzZShldi5kYXRhKSk7CiAgZXMub25vcGVuID0gKCkgPT4gcG9zdCgnL2FwaS9maW5kJywge30pLmNhdGNoKCgpPT57fSk7CiAgZXMub25lcnJvciA9ICgpID0+IHsgaWYgKGVzLnJlYWR5U3RhdGUgPT09IEV2ZW50U291cmNlLkNMT1NFRCkgc3lzKCdDb25uZWN0aW9uIGxvc3QuIFJlZnJlc2ggdGhlIHBhZ2UgdG8gc3RhcnQgYWdhaW4uJyk7IH07Cn0KJCgnc3RhcnQnKS5vbmNsaWNrID0gam9pbjsKJCgnbmljaycpLm9ua2V5ZG93biA9IGUgPT4geyBpZiAoZS5rZXkgPT09ICdFbnRlcicpIGpvaW4oKTsgfTsKCi8qIC0tLS0gZXZlbnRzIC0tLS0gKi8KZnVuY3Rpb24gaGFuZGxlKGV2KXsKICBpZiAoZXYudHlwZSA9PT0gJ3dhaXRpbmcnKXsgcmVzZXQoKTsgc2V0U3RhdGUoZmFsc2UsICdMb29raW5nIGZvciBhIHN0cmFuZ2Vy4oCmJywgJ0hhbmcgb24sIHdhaXRpbmcgZm9yIGFub3RoZXIgc3R1ZGVudCB0byBqb2luJyk7IHN5cygnV2FpdGluZyBmb3IgYW5vdGhlciBzdHVkZW504oCmJyk7IH0KICBpZiAoZXYudHlwZSA9PT0gJ21hdGNoZWQnKXsgcmVzZXQoKTsgc2V0U3RhdGUodHJ1ZSwgZXYucGFydG5lciwgJ0Egc3RyYW5nZXIgZnJvbSBJSVVDIMK3IHlvdSBhcmUgJyArIG1lLm5pY2spOyBzeXMoJ1lvdSBhcmUgY29ubmVjdGVkIHdpdGggJyArIGV2LnBhcnRuZXIgKyAnLiBTYXkgc2FsYW0hJyk7ICQoJ3RleHQnKS5mb2N1cygpOyB9CiAgaWYgKGV2LnR5cGUgPT09ICdwYXJ0bmVyX2xlZnQnKXsgc2V0U3RhdGUoZmFsc2UsICdTdHJhbmdlciBsZWZ0JywgJycpOyBzeXMoZXYubmljayArICcgbGVmdCB0aGUgY2hhdC4gVGFwIOKAnE5leHQgc3RyYW5nZXLigJ0gdG8gZmluZCBzb21lb25lIG5ldy4nKTsgY2xlYXJSZXBseSgpOyB9CiAgaWYgKGV2LnR5cGUgPT09ICdtc2cnKSBhZGRNc2coZXYubXNnKTsKICBpZiAoZXYudHlwZSA9PT0gJ3JlYWN0aW9uJyl7IGNvbnN0IG0gPSBtc2dzLmdldChldi5taWQpOyBpZiAobSl7IG0uZGF0YS5yZWFjdGlvbnMgPSBldi5yZWFjdGlvbnM7IHJlbmRlckNoaXBzKG0pOyB9IH0KfQpmdW5jdGlvbiBzZXRTdGF0ZShvbiwgbmFtZSwgc3ViKXsKICBjb25uZWN0ZWQgPSBvbjsgJCgnZG90JykuY2xhc3NMaXN0LnRvZ2dsZSgnb24nLCBvbik7CiAgJCgnd2hvTmFtZScpLnRleHRDb250ZW50ID0gbmFtZTsgJCgnd2hvU3ViJykudGV4dENvbnRlbnQgPSBzdWI7CiAgJCgndGV4dCcpLmRpc2FibGVkID0gIW9uOyAkKCdzZW5kJykuZGlzYWJsZWQgPSAhb247Cn0KZnVuY3Rpb24gcmVzZXQoKXsgJCgnbG9nJykuaW5uZXJIVE1MID0gJyc7IG1zZ3MuY2xlYXIoKTsgY2xlYXJSZXBseSgpOyAkKCdzZW5kRXJyJykudGV4dENvbnRlbnQgPSAnJzsgfQpmdW5jdGlvbiBzeXModCl7IGNvbnN0IGQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTsgZC5jbGFzc05hbWUgPSAnc3lzJzsgZC50ZXh0Q29udGVudCA9IHQ7ICQoJ2xvZycpLmFwcGVuZChkKTsgc2Nyb2xsKCk7IH0KY29uc3Qgc2Nyb2xsID0gKCkgPT4geyAkKCdsb2cnKS5zY3JvbGxUb3AgPSAkKCdsb2cnKS5zY3JvbGxIZWlnaHQ7IH07CgovKiAtLS0tIG1lc3NhZ2VzIC0tLS0gKi8KZnVuY3Rpb24gYWRkTXNnKG0pewogIGNvbnN0IG1pbmUgPSBtLmZyb20gPT09IG1lLmlkOwogIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpOyByb3cuY2xhc3NOYW1lID0gJ3JvdyAnICsgKG1pbmUgPyAnbWluZScgOiAndGhlaXJzJyk7IHJvdy5pZCA9IG0ubWlkOwogIGlmICghbWluZSl7IGNvbnN0IG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTsgbi5jbGFzc05hbWUgPSAnbmljayc7IG4udGV4dENvbnRlbnQgPSBtLm5pY2s7IHJvdy5hcHBlbmQobik7IH0KICBjb25zdCBiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IGIuY2xhc3NOYW1lID0gJ2J1YmJsZSc7CiAgaWYgKG0ucmVwbHlUbyl7CiAgICBjb25zdCBxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IHEuY2xhc3NOYW1lID0gJ3F1b3RlJzsKICAgIGNvbnN0IHFiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYicpOyBxYi50ZXh0Q29udGVudCA9IG0ucmVwbHlUby5uaWNrID09PSBtZS5uaWNrID8gJ1lvdScgOiBtLnJlcGx5VG8ubmljazsKICAgIHEuYXBwZW5kKHFiLCBkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShtLnJlcGx5VG8udGV4dCkpOwogICAgcS5vbmNsaWNrID0gKCkgPT4geyBjb25zdCB0ID0gJChtLnJlcGx5VG8ubWlkKTsgaWYgKHQpeyB0LnNjcm9sbEludG9WaWV3KHtibG9jazonY2VudGVyJ30pOyB0LmNsYXNzTGlzdC5hZGQoJ2ZsYXNoJyk7IHNldFRpbWVvdXQoKCk9PnQuY2xhc3NMaXN0LnJlbW92ZSgnZmxhc2gnKSwxMjAwKTsgfSB9OwogICAgYi5hcHBlbmQocSk7CiAgfQogIGIuYXBwZW5kKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKG0udGV4dCkpOyByb3cuYXBwZW5kKGIpOwogIGNvbnN0IGNoaXBzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IGNoaXBzLmNsYXNzTmFtZSA9ICdjaGlwcyc7IHJvdy5hcHBlbmQoY2hpcHMpOwogIGNvbnN0IHRvb2xzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IHRvb2xzLmNsYXNzTmFtZSA9ICd0b29scyc7CiAgY29uc3QgcmIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTsgcmIudGV4dENvbnRlbnQgPSAn4oapIFJlcGx5JzsgcmIub25jbGljayA9ICgpID0+IHNldFJlcGx5KG0pOwogIGNvbnN0IGViID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7IGViLnRleHRDb250ZW50ID0gJ+KYuiBSZWFjdCc7IGViLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ1JlYWN0Jyk7CiAgZWIub25jbGljayA9ICgpID0+IHRvZ2dsZVBpY2tlcih0b29scywgbS5taWQpOwogIHRvb2xzLmFwcGVuZChyYiwgZWIpOyByb3cuYXBwZW5kKHRvb2xzKTsKICAkKCdsb2cnKS5hcHBlbmQocm93KTsgbXNncy5zZXQobS5taWQsIHtkYXRhOiBtLCBjaGlwc30pOyByZW5kZXJDaGlwcyhtc2dzLmdldChtLm1pZCkpOyBzY3JvbGwoKTsKfQpmdW5jdGlvbiByZW5kZXJDaGlwcyhtKXsKICBtLmNoaXBzLmlubmVySFRNTCA9ICcnOwogIGZvciAoY29uc3QgW2UsIGlkc10gb2YgT2JqZWN0LmVudHJpZXMobS5kYXRhLnJlYWN0aW9ucyB8fCB7fSkpewogICAgY29uc3QgYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpOyBjLmNsYXNzTmFtZSA9ICdjaGlwJyArIChpZHMuaW5jbHVkZXMobWUuaWQpID8gJyBtZScgOiAnJyk7CiAgICBjLnRleHRDb250ZW50ID0gZSArICcgJyArIGlkcy5sZW5ndGg7IGMub25jbGljayA9ICgpID0+IHJlYWN0KG0uZGF0YS5taWQsIGUpOyBtLmNoaXBzLmFwcGVuZChjKTsKICB9Cn0KZnVuY3Rpb24gdG9nZ2xlUGlja2VyKHRvb2xzLCBtaWQpewogIGNvbnN0IG9sZCA9IHRvb2xzLnF1ZXJ5U2VsZWN0b3IoJy5waWNrZXInKTsgaWYgKG9sZCl7IG9sZC5yZW1vdmUoKTsgcmV0dXJuOyB9CiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLnBpY2tlcicpLmZvckVhY2gocCA9PiBwLnJlbW92ZSgpKTsKICBjb25zdCBwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IHAuY2xhc3NOYW1lID0gJ3BpY2tlcic7CiAgRU1PSkkuZm9yRWFjaChlID0+IHsgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpOyBiLnRleHRDb250ZW50ID0gZTsgYi5vbmNsaWNrID0gKCkgPT4geyByZWFjdChtaWQsIGUpOyBwLnJlbW92ZSgpOyB9OyBwLmFwcGVuZChiKTsgfSk7CiAgdG9vbHMuYXBwZW5kKHApOwp9CmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZSA9PiB7IGlmICghZS50YXJnZXQuY2xvc2VzdCgnLnRvb2xzJykpIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5waWNrZXInKS5mb3JFYWNoKHAgPT4gcC5yZW1vdmUoKSk7IH0pOwpjb25zdCByZWFjdCA9IChtaWQsIGVtb2ppKSA9PiBwb3N0KCcvYXBpL3JlYWN0Jywge21pZCwgZW1vaml9KS5jYXRjaChlID0+IGZsYXNoRXJyKGUubWVzc2FnZSkpOwoKLyogLS0tLSByZXBseSAtLS0tICovCmZ1bmN0aW9uIHNldFJlcGx5KG0peyByZXBseVRvID0gbS5taWQ7ICQoJ3JlcGx5VHh0JykudGV4dENvbnRlbnQgPSAnUmVwbHlpbmcgdG8gJyArIChtLmZyb20gPT09IG1lLmlkID8gJ3lvdXJzZWxmJyA6IG0ubmljaykgKyAnOiAnICsgbS50ZXh0OyAkKCdyZXBseUJhcicpLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpOyAkKCd0ZXh0JykuZm9jdXMoKTsgfQpmdW5jdGlvbiBjbGVhclJlcGx5KCl7IHJlcGx5VG8gPSBudWxsOyAkKCdyZXBseUJhcicpLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpOyB9CiQoJ3JlcGx5WCcpLm9uY2xpY2sgPSBjbGVhclJlcGx5OwoKLyogLS0tLSBzZW5kIC0tLS0gKi8KbGV0IGVyclQ7CmZ1bmN0aW9uIGZsYXNoRXJyKHQpeyAkKCdzZW5kRXJyJykudGV4dENvbnRlbnQgPSB0OyBjbGVhclRpbWVvdXQoZXJyVCk7IGVyclQgPSBzZXRUaW1lb3V0KCgpID0+ICQoJ3NlbmRFcnInKS50ZXh0Q29udGVudCA9ICcnLCA1MDAwKTsgfQphc3luYyBmdW5jdGlvbiBzZW5kTXNnKCl7CiAgY29uc3QgdCA9ICQoJ3RleHQnKS52YWx1ZS50cmltKCk7IGlmICghdCB8fCAhY29ubmVjdGVkKSByZXR1cm47CiAgdHJ5IHsgYXdhaXQgcG9zdCgnL2FwaS9zZW5kJywge3RleHQ6IHQsIHJlcGx5VG99KTsgJCgndGV4dCcpLnZhbHVlID0gJyc7ICQoJ3RleHQnKS5zdHlsZS5oZWlnaHQgPSAnYXV0byc7IGNsZWFyUmVwbHkoKTsgJCgnc2VuZEVycicpLnRleHRDb250ZW50ID0gJyc7IH0KICBjYXRjaChlKXsgZmxhc2hFcnIoZS5tZXNzYWdlICsgJyBNZXNzYWdlIG5vdCBzZW50LicpOyB9Cn0KJCgnc2VuZCcpLm9uY2xpY2sgPSBzZW5kTXNnOwokKCd0ZXh0Jykub25rZXlkb3duID0gZSA9PiB7IGlmIChlLmtleSA9PT0gJ0VudGVyJyAmJiAhZS5zaGlmdEtleSl7IGUucHJldmVudERlZmF1bHQoKTsgc2VuZE1zZygpOyB9IH07CiQoJ3RleHQnKS5vbmlucHV0ID0gZSA9PiB7IGUudGFyZ2V0LnN0eWxlLmhlaWdodCA9ICdhdXRvJzsgZS50YXJnZXQuc3R5bGUuaGVpZ2h0ID0gTWF0aC5taW4oZS50YXJnZXQuc2Nyb2xsSGVpZ2h0LCAxMjApICsgJ3B4JzsgfTsKJCgnbmV4dCcpLm9uY2xpY2sgPSAoKSA9PiB7IHJlc2V0KCk7IHNldFN0YXRlKGZhbHNlLCAnTG9va2luZyBmb3IgYSBzdHJhbmdlcuKApicsICcnKTsgcG9zdCgnL2FwaS9uZXh0Jywge30pLmNhdGNoKGUgPT4gZmxhc2hFcnIoZS5tZXNzYWdlKSk7IH07Cjwvc2NyaXB0Pgo8L2JvZHk+CjwvaHRtbD4K', 'base64');

// ---------- Content filter ----------
const collapse = s => s.replace(/(.)\1+/gu, '$1'); // baal -> bal, fuuuck -> fuck
const BLOCKED = new Set([
  'ba', 'baal', 'shawwa', 'dhon', 'heda', 'fuck', 'sex', 'choda', 'chudi', 'sona', 'voda', 'nunu' , 'mc' , 'bc', 'khankirpola', 'khanki', 'magi', 
  'বাল', 'বা', 'শালা', 'ধন', 'ধোন', 'হেডা', 'চোদা', 'চুদি', 'সেক্স', 'সোনা', 'শাওয়া', 'ভোদা' , 'মাদারচোদ' , 'মাগিরপোলা' , 'মাগী' ,
].map(collapse));
const LEET = { '@': 'a', '$': 's', '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't' };
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

function checkText(raw) {
  const text = raw.normalize('NFC');
  // 1) email (incl. "name at gmail dot com")
  if (/[\w.+-]*@[\w-]+/i.test(text) ||
      /[\w.+-]+\s*[\[(]\s*at\s*[\])]\s*[\w-]+/i.test(text) ||
      /\bat\b\s*\w+\s*(\.|\bdot\b|[\[(]\s*dot\s*[\])])\s*(com|net|org|edu|bd)\b/i.test(text))
    return 'Email addresses are not allowed.';
  // 2) phone number (9+ digits even if spaced/dashed; Bangla digits too)
  const digits = text.replace(/[০-৯]/g, d => BN_DIGITS.indexOf(d))
                     .replace(/[\s\-.()+_,/]/g, '');
  if (/\d{9,}/.test(digits)) return 'Phone numbers are not allowed.';
  // 3) slang / blocked words (whole-word match so "essex" or "dhonyobad" are fine)
  const lower = text.toLowerCase();
  const variants = [lower, lower.replace(/[@$013457]/g, c => LEET[c])];
  for (const v of variants) {
    const tokens = v.match(/[\p{L}\p{M}]+/gu) || [];
    if (tokens.some(t => BLOCKED.has(collapse(t)))) return 'Please avoid inappropriate words.';
    // spaced-out letters like "f u c k"
    const squashed = collapse(v.replace(/[^\p{L}\p{M}]/gu, ''));
    if (squashed.includes('fuk') || squashed.includes('fuck')) return 'Please avoid inappropriate words.';
  }
  return null;
}

// ---------- State ----------
const users = new Map();  // id -> {id, nick, res, partner, room}
let queue = [], uid = 0, mid = 0;
const send = (u, o) => { if (u && u.res) u.res.write(`data: ${JSON.stringify(o)}\n\n`); };
const json = (res, code, o) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
const body = req => new Promise(r => { let b = ''; req.on('data', c => { b += c; if (b.length > 1e5) req.destroy(); }); req.on('end', () => { try { r(JSON.parse(b || '{}')); } catch { r({}); } }); });

function find(u) {
  if (u.partner) return;
  queue = queue.filter(x => x !== u && users.has(x.id) && x.res);
  const other = queue.shift();
  if (!other) { queue.push(u); return send(u, { type: 'waiting' }); }
  const room = { msgs: new Map() };
  u.partner = other; other.partner = u; u.room = other.room = room;
  send(u, { type: 'matched', partner: other.nick });
  send(other, { type: 'matched', partner: u.nick });
}
function leave(u) {
  const p = u.partner;
  if (p) { p.partner = null; p.room = null; send(p, { type: 'partner_left', nick: u.nick }); }
  u.partner = null; u.room = null;
  queue = queue.filter(x => x !== u);
}

// ---------- API ----------
async function api(req, res, url) {
  const b = await body(req);
  if (url === '/api/join') {
    const nick = String(b.nick || '').trim();
    if (nick.length < 2 || nick.length > 20) return json(res, 400, { error: 'Nickname must be 2–20 characters.' });
    const bad = checkText(nick);
    if (bad) return json(res, 400, { error: 'Nickname: ' + bad });
    const id = 'u' + (++uid);
    users.set(id, { id, nick, res: null, partner: null, room: null });
    return json(res, 200, { id, nick });
  }
  const u = users.get(b.id);
  if (!u) return json(res, 401, { error: 'Session expired. Please refresh.' });
  if (url === '/api/find') { find(u); return json(res, 200, {}); }
  if (url === '/api/next') { leave(u); find(u); return json(res, 200, {}); }
  if (!u.partner) return json(res, 400, { error: 'You are not connected to a stranger.' });
  if (url === '/api/send') {
    const text = String(b.text || '').trim();
    if (!text) return json(res, 400, { error: 'Message is empty.' });
    if (text.length > 500) return json(res, 400, { error: 'Message is too long (max 500).' });
    const bad = checkText(text);
    if (bad) return json(res, 400, { error: bad });
    let replyTo = null;
    const orig = b.replyTo && u.room.msgs.get(b.replyTo);
    if (orig) replyTo = { mid: orig.mid, nick: orig.nick, text: orig.text.slice(0, 80) };
    const msg = { mid: 'm' + (++mid), from: u.id, nick: u.nick, text, replyTo, reactions: {} };
    u.room.msgs.set(msg.mid, msg);
    send(u, { type: 'msg', msg }); send(u.partner, { type: 'msg', msg });
    return json(res, 200, {});
  }
  if (url === '/api/react') {
    const msg = u.room.msgs.get(b.mid);
    if (!msg || !['❤️', '😂', '👍', '😮', '😢'].includes(b.emoji)) return json(res, 400, { error: 'Invalid reaction.' });
    const arr = msg.reactions[b.emoji] || (msg.reactions[b.emoji] = []);
    const i = arr.indexOf(u.id);
    i >= 0 ? arr.splice(i, 1) : arr.push(u.id);
    if (!arr.length) delete msg.reactions[b.emoji];
    const ev = { type: 'reaction', mid: msg.mid, reactions: msg.reactions };
    send(u, ev); send(u.partner, ev);
    return json(res, 200, {});
  }
  json(res, 404, { error: 'Not found' });
}

// ---------- HTTP ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript' };
const CAMPUS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A2E22"/><stop offset=".5" stop-color="#2E8B5E"/><stop offset=".82" stop-color="#F0C766"/><stop offset="1" stop-color="#E3A92B"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E8B5E"/><stop offset="1" stop-color="#0A2E22"/></linearGradient><pattern id="w" width="28" height="36" patternUnits="userSpaceOnUse"><rect x="7" y="9" width="14" height="20" rx="7" fill="#0A2E22" opacity=".55"/></pattern></defs><rect width="600" height="800" fill="url(#s)"/><g fill="#fff" opacity=".8"><circle cx="70" cy="60" r="2"/><circle cx="160" cy="120" r="1.5"/><circle cx="260" cy="50" r="2"/><circle cx="360" cy="110" r="1.5"/><circle cx="540" cy="70" r="2"/><circle cx="420" cy="40" r="1.5"/></g><circle cx="480" cy="210" r="44" fill="#FFF3C4" opacity=".92"/><path d="M0 540Q150 460 300 510T600 490V800H0z" fill="#17533C"/><rect x="20" y="470" width="140" height="130" fill="#D6E8DD"/><rect x="20" y="470" width="140" height="130" fill="url(#w)"/><rect x="440" y="490" width="150" height="110" fill="#D6E8DD"/><rect x="440" y="490" width="150" height="110" fill="url(#w)"/><rect x="165" y="340" width="22" height="260" fill="#E4F1EA"/><rect x="413" y="340" width="22" height="260" fill="#E4F1EA"/><path d="M162 340L176 296L190 340zM410 340L424 296L438 340z" fill="#E3A92B"/><rect x="190" y="430" width="220" height="170" fill="#E4F1EA"/><path d="M222 430A78 78 0 0 1 378 430z" fill="#CFE4D8" stroke="#E3A92B" stroke-width="4"/><path d="M300 352V326" stroke="#E3A92B" stroke-width="4"/><circle cx="300" cy="322" r="6" fill="#E3A92B"/><g fill="#12503A"><path d="M278 600V528a22 22 0 0 1 44 0V600z"/><path d="M206 500v-20a12 12 0 0 1 24 0v20zM246 500v-20a12 12 0 0 1 24 0v20zM330 500v-20a12 12 0 0 1 24 0v20zM370 500v-20a12 12 0 0 1 24 0v20z"/></g><rect y="598" width="600" height="202" fill="url(#g)"/><path d="M268 800L282 598H318L332 800z" fill="#E4F1EA" opacity=".85"/><g stroke="#0A2E22" fill="none" stroke-width="5" stroke-linecap="round"><path d="M80 740Q92 670 85 610M85 610q-40-10-60 20M85 610q-10-40-50-45M85 610q30-35 70-25M85 610q40 0 55 30"/><path d="M520 740Q508 670 515 610M515 610q40-10 60 20M515 610q10-40 50-45M515 610q-30-35-70-25M515 610q-40 0-55 30"/></g></svg>`;
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 58V30C8 14 20 6 32 6s24 8 24 24v28z" fill="#12503A" stroke="#E3A92B" stroke-width="3"/><path d="M32 11a5 5 0 1 0 3 9a4 4 0 1 1-3-9z" fill="#E3A92B"/><rect x="14" y="27" width="23" height="15" rx="7.5" fill="#fff"/><path d="M19 41l-2 7 8-7z" fill="#fff"/><rect x="27" y="36" width="23" height="15" rx="7.5" fill="#E3A92B"/><path d="M45 50l3 7-9-7z" fill="#E3A92B"/></svg>`;
http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/campus') { // put your own iiuc.jpg / iiuc.png next to server.js to replace this built-in illustration
    for (const n of ['iiuc.jpg', 'iiuc.jpeg', 'iiuc.png', 'iiuc.webp']) {
      const f = path.join(__dirname, n);
      if (fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': MIME[path.extname(n)] }); return res.end(fs.readFileSync(f)); }
    }
    res.writeHead(200, { 'Content-Type': 'image/svg+xml' }); return res.end(CAMPUS_SVG);
  }
  if (url === '/logo') { // put your own logo.png / logo.jpg / logo.svg next to server.js to replace the built-in one
    for (const n of ['logo.png', 'logo.jpg', 'logo.jpeg', 'logo.webp', 'logo.svg']) {
      const f = path.join(__dirname, n);
      if (fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': MIME[path.extname(n)] }); return res.end(fs.readFileSync(f)); }
    }
    res.writeHead(200, { 'Content-Type': 'image/svg+xml' }); return res.end(LOGO_SVG);
  }
  if (req.method === 'POST' && url.startsWith('/api/')) return api(req, res, url);
  if (url === '/events') {
    const u = users.get(new URL(req.url, 'http://x').searchParams.get('id'));
    if (!u) { res.writeHead(401); return res.end(); }
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    u.res = res; res.write('retry: 2000\n\n');
    const hb = setInterval(() => res.write(': ping\n\n'), 25000);
    req.on('close', () => { clearInterval(hb); leave(u); users.delete(u.id); });
    return;
  }
  if (url === '/' || url === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(INDEX); }
  res.writeHead(404); return res.end('Not found');
  const file = '';
  if (!file.startsWith(PUB)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(PORT, () => console.log(`IIUC Two Strangers running → http://localhost:${PORT}`));
