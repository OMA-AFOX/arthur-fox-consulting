import base64,subprocess
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.goto('http://localhost:4191/'); g.evaluate('ready')
    f=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-b:v','4500k','-maxrate','9000k','-bufsize','12000k','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','60','v.tmp.mp4'],stdin=subprocess.PIPE)
    for i in range(38*30): f.stdin.write(base64.b64decode(g.evaluate(f'shot({i/30:.5f},.94)').split(',')[1]))
    f.stdin.close(); print(f.wait())
