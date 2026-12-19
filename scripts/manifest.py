import re
p='android/app/src/main/AndroidManifest.xml';s=open(p).read()
perms=['ACCESS_FINE_LOCATION','ACCESS_COARSE_LOCATION','FOREGROUND_SERVICE','FOREGROUND_SERVICE_LOCATION','POST_NOTIFICATIONS','VIBRATE','WAKE_LOCK']
add=''.join(f'    <uses-permission android:name="android.permission.{x}" />\n' for x in perms if x not in s)
s=s.replace('<application',add+'    <application',1);open(p,'w').write(s)
