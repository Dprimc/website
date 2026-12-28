// The topics on the homepage. Each one opens to show its videos.
// "id" is the part after "watch?v=" in the YouTube address.
export const topics = [
  {
    name: 'Windows and servers',
    detail: 'User accounts, domain controllers, remote desktop',
    videos: [
      { id: 'MrkkHZqCpJE', title: 'Build a domain controller for your home lab' },
      { id: 'kZmeQgz3G_o', title: 'Build a Windows Server 2022 terminal server' },
      { id: 'eNgiJNNdKlg', title: 'Manage users with Command Prompt' },
    ],
  },
  {
    name: 'Linux',
    detail: 'Installing Ubuntu, basic commands, fixing errors',
    videos: [
      { id: 'cDK50URxq4c', title: 'Install Ubuntu 22.04 and fix the RST error' },
      { id: 'eqqy70K-_gg', title: 'Windows vs Ubuntu: local users and groups commands' },
      { id: 'ukwdeWF0PTo', title: 'Fix the AnyDesk "display_server_not_supported" error' },
    ],
  },
  {
    name: 'Microsoft 365',
    detail: 'SharePoint, OneDrive, Outlook, Entra',
    videos: [
      { id: 'O6of3Z3FgBw', title: 'Sync SharePoint to your computer' },
      { id: 'InOCpUI_Yx8', title: 'Add a shared mailbox in Outlook on Mac' },
      { id: 'DeW1gAfdGOA', title: 'Free up space on your C drive with OneDrive or SharePoint' },
      { id: 'PQVhLp1uLqo', title: 'Disconnect Microsoft Entra Connect' },
    ],
  },
  {
    name: 'Mac',
    detail: 'Terminal, Homebrew, bootable USB drives',
    videos: [
      { id: '3ogsvSAf4W4', title: 'Make a bootable USB drive on Mac' },
      { id: 'KuT1S3cwm5I', title: 'Manage users with Terminal' },
      { id: 'gxHzV4NtNZs', title: 'Install Homebrew on Mac' },
    ],
  },
  {
    name: 'Remote access',
    detail: 'AnyDesk, Cisco AnyConnect VPN',
    videos: [
      { id: 'PdcCpgXiZ80', title: 'Install Cisco AnyConnect with Start Before Login' },
      { id: '94SMIwHir0s', title: 'Secure AnyDesk' },
      { id: 'llPFBBSOj3g', title: 'Install AnyDesk 9 on Windows 11' },
    ],
  },
];
